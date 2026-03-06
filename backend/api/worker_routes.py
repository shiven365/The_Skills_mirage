from fastapi import APIRouter
from models import WorkerProfile, WorkerResult, ReskillingStep
import os
import json
import sqlite3
from database import SessionLocal, JobListing
import requests
from datetime import datetime, timedelta

router = APIRouter()

@router.post("/process", response_model=WorkerResult)
def process_worker_profile(profile: WorkerProfile):
    """
    Takes the worker profile and maps it against live L1 Market Data
    to generate a Risk Score and Reskilling Path using Gemini 2.5 Flash.
    """
    title = profile.job_title
    city = profile.city
    
    db = SessionLocal()
    city_jobs = db.query(JobListing).filter(JobListing.city == city).count()
    
    now = datetime.utcnow()
    thirty_days_ago = now - timedelta(days=30)
    sixty_days_ago = now - timedelta(days=60)
    
    # Live dynamic metrics for the specific role
    recent_jobs = db.query(JobListing).filter(
        JobListing.city == city,
        JobListing.title.ilike(f"%{title}%"),
        JobListing.scraped_at >= thirty_days_ago
    ).all()
    
    older_jobs_count = db.query(JobListing).filter(
        JobListing.city == city,
        JobListing.title.ilike(f"%{title}%"),
        JobListing.scraped_at >= sixty_days_ago,
        JobListing.scraped_at < thirty_days_ago
    ).count()
    
    db.close()

    recent_count = len(recent_jobs)
    old_count = older_jobs_count if older_jobs_count > 0 else max(1, recent_count // 2)
    hiring_trend = ((recent_count - old_count) / old_count) * 100

    ai_mentions = 0
    valid_jobs = 0
    for job in recent_jobs:
        skills = job.skills
        if isinstance(skills, str):
            try: skills = json.loads(skills)
            except: skills = []
        skills_lower = [s.lower() for s in skills] if skills else []
        if any("ai" in s or "prompt" in s or "machine" in s or "chatbot" in s or "autom" in s for s in skills_lower):
            ai_mentions += 1
        valid_jobs += 1
        
    ai_penetration = (ai_mentions / valid_jobs * 100) if valid_jobs > 0 else 0
    
    try:
        api_key = os.environ.get("GEMINI_API_KEY", "").replace("key=", "").strip()
        if not api_key:
             raise ValueError("GEMINI_API_KEY is not configured")
             
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
        prompt = f"""
        Act as an AI Workforce Intelligence Engine.
        Analyze this worker profile:
        Title: {title}
        City: {city}
        Years Experience: {profile.experience_years}
        Write-up: {profile.write_up}
        
        Live Market Data Context (Do NOT use predefined roles):
        Total recent {title} jobs in {city}: {recent_count} (out of {city_jobs} general local jobs)
        Hiring Trend (Last 30 days): {hiring_trend:.1f}% volume growth/decline
        AI Skill Penetration in local {title} descriptions: {ai_penetration:.1f}%
        
        CRITICAL RULES FOR SCORING:
        - Determine AI Risk strictly using the mathematical trends above!
        - If the Hiring Trend is deeply negative (less than -10%) AND AI Skill Penetration is high (over 20%), the vulnerability score should be HIGH (75-100).
        - If the Hiring Trend is positive AND AI Penetration is high, the vulnerability is LOW (15-40) because AI is creating new jobs/augmenting.
        - If AI Penetration is 0, base the score primarily on whether their manual write-up tasks are generally automatable based on standard industry knowledge.
        
        Calculate an AI Risk Score (0-100) and identify a Safer Target Role and a step-by-step Reskilling Path.
        Return ONLY a matching JSON structure exactly like this:
        {{
            "risk_score": 75,
            "risk_level": "HIGH RISK",
            "risk_factors": ["High AI automation in data entry", "Hiring in Pune declined by 20%"],
            "target_role": "Data Analyst (AI-Assisted)",
            "reskilling_path": [
                {{"week": "Week 1-2", "course_name": "Prompt Engineering Basics", "platform": "Coursera", "duration_hours": 10, "link": "https://coursera.org/..."}}
            ]
        }}
        """
        
        payload = {
            "contents": [{"parts": [{"text": prompt}]}]
        }
        
        res = requests.post(url, json=payload, timeout=30)
        
        if res.status_code != 200:
            raise ValueError(f"API Error {res.status_code}: {res.text}")
            
        json_data = res.json()
        try:
            text = json_data["candidates"][0]["content"]["parts"][0]["text"].strip()
        except (KeyError, IndexError):
            raise ValueError(f"Unexpected API Response format: {json_data}")
            
        if text.startswith("```json"):
            text = text[7:]
        elif text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
            
        data = json.loads(text.strip())
        
        path = []
        for step in data.get("reskilling_path", []):
            path.append(ReskillingStep(
                week=step.get("week", "Wk 1"),
                course_name=step.get("course_name", "Unknown"),
                platform=step.get("platform", "Unknown"),
                duration_hours=step.get("duration_hours", 0),
                link=step.get("link", "")
            ))
            
        return WorkerResult(
            risk_score=data.get("risk_score", 50),
            risk_level=data.get("risk_level", "MEDIUM RISK"),
            risk_factors=data.get("risk_factors", []),
            target_role=data.get("target_role", "Unknown"),
            reskilling_path=path
        )
    except Exception as e:
        print("Error processing worker profile:", e)
        # Fallback if Gemini fails or JSON is malformed
        return WorkerResult(
            risk_score=50,
            risk_level="MEDIUM RISK",
            risk_factors=[str(e)],
            target_role=f"Senior {title}",
            reskilling_path=[]
        )
