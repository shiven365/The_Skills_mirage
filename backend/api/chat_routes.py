from fastapi import APIRouter
from models import ChatRequest, ChatMessage
import os
import sqlite3
from database import SessionLocal, JobListing
import requests

router = APIRouter()

@router.post("/")
def chat_with_bot(request: ChatRequest):
    """
    Handles context-aware Chatbot queries (English + Hindi).
    Answers the specific question types using L1 data + user profile using Gemini 2.5 Flash.
    """
    profile = request.worker_profile
    user_msg = request.message
    
    # 1. Gather L1 Context (Jobs Database)
    db = SessionLocal()
    total_jobs = db.query(JobListing).filter(JobListing.city == profile.city).count()
    domain_jobs = db.query(JobListing).filter(
        JobListing.city == profile.city,
        JobListing.title.ilike(f"%{profile.job_title}%")
    ).count()
    
    # Calculate simple hiring momentum (last 30 vs previous 30)
    from datetime import datetime, timedelta
    now = datetime.utcnow()
    thirty_days_ago = now - timedelta(days=30)
    sixty_days_ago = now - timedelta(days=60)
    
    recent_jobs = db.query(JobListing).filter(
        JobListing.city == profile.city,
        JobListing.title.ilike(f"%{profile.job_title}%"),
        JobListing.scraped_at >= thirty_days_ago
    ).all()
    old_jobs = db.query(JobListing).filter(
        JobListing.city == profile.city,
        JobListing.title.ilike(f"%{profile.job_title}%"),
        JobListing.scraped_at >= sixty_days_ago,
        JobListing.scraped_at < thirty_days_ago
    ).count()
    
    recent_count = len(recent_jobs)
    hiring_trend = 0
    if old_jobs > 0:
        hiring_trend = ((recent_count - old_jobs) / old_jobs) * 100
        
    # Calculate AI Penetration
    ai_mentions = 0
    for job in recent_jobs:
        skills = job.skills
        if isinstance(skills, str):
            import json
            try: skills = json.loads(skills)
            except: skills = []
        skills_lower = [s.lower() for s in skills] if skills else []
        if any("ai" in s or "prompt" in s or "machine" in s or "chatbot" in s or "autom" in s for s in skills_lower):
            ai_mentions += 1
            
    ai_penetration = (ai_mentions / recent_count * 100) if recent_count > 0 else 0
    db.close()
    
    # 2. Gather short courses (Courses Database)
    courses_info = "No specific courses found."
    try:
        if os.path.exists("courses.db"):
            conn = sqlite3.connect("courses.db")
            cursor = conn.cursor()
            # Fetch courses dynamically based on user's job title
            search_term = profile.job_title if profile.job_title else "technology"
            search_pattern = f"%{search_term}%"
            
            query = """
                SELECT course_name, provider, course_url, duration, abstract 
                FROM courses 
                WHERE keywords LIKE ? OR course_name LIKE ? OR abstract LIKE ?
                LIMIT 8
            """
            cursor.execute(query, (search_pattern, search_pattern, search_pattern)) 
            courses = cursor.fetchall()
            
            # Fallback to random courses if no specific matches found
            if not courses:
                cursor.execute("SELECT course_name, provider, course_url, duration, abstract FROM courses LIMIT 8")
                courses = cursor.fetchall()
            if courses:
                courses_info = "\\n".join([f"- {c[0]} by {c[1]} ({c[3]}) - Link: {c[2]}\\n  Abstract: {c[4][:100]}..." for c in courses])
            conn.close()
    except Exception as e:
         print(f"Error reading courses DB: {e}")

    # 3. Construct prompt
    system_prompt = f"""
    You are an AI Workforce Intelligence Chatbot designed to help workers understand their job risk, career opportunities, and reskilling options.
    You are part of a two-layer system: Layer 1 (Job Market Intelligence) and Layer 2 (Worker Intelligence Engine - YOU).
    Your responses must always be context-aware and data-driven. Do NOT generate generic advice.

    ---
    WORKER PROFILE INPUT
    Current Job Title: {profile.job_title}
    City: {profile.city}
    Years of Experience: {profile.experience_years}
    Job Description: {profile.write_up}
    
    You must extract relevant skills and understand the worker's role before answering questions.
    
    ---
    DATABASE SOURCES
    1. Job Market Database (LIVE FACTS):
    - Total generic jobs in {profile.city}: {total_jobs}
    - Total {profile.job_title} jobs in {profile.city}: {domain_jobs}
    - 30-Day Hiring Momentum for {profile.job_title} in {profile.city}: {hiring_trend:.1f}% growth/decline
    - AI Skill Penetration for {profile.job_title}: {ai_penetration:.1f}%
    
    2. Course Database (AVAILABLE COURSES):
    {courses_info}
    Never hallucinate course websites. ONLY use the courses provided above.

    ---
    MANDATORY QUESTION LOGIC
    1. Why is my risk score high?
    Explain using ONLY the job market signals above (decline in hiring, AI tool penetration, job availability in their city).
    
    2. Show paths under 4 months
    Generate a short 1-to-4 month reskilling roadmap using ONLY courses from the Course Database above.
    
    3. How many [Role] jobs in [City]?
    If they ask about their own role/city, reply with EXACTLY: "{domain_jobs}". If they ask about general jobs in their city, reply with EXACTLY "{total_jobs}". State it conversationally.
    
    4. Is this NPTEL certificate recognised?
    Explain factually that NPTEL certificates are issued by IITs and recognized by companies and universities.
    
    5. Hindi / Multilingual formatting
    Detect the user's language automatically (English, Hindi, regional). 
    If the user asks "मुझे कहाँ से शुरू करना चाहिए?", respond entirely in clear, supportive Hindi based on the data facts.

    ---
    RESPONSE STYLE
    - Personalized, concise, practical, data-driven.
    - Avoid generic motivational answers. Always explain reasoning.
    - Output clear sections when appropriate (e.g., "Worker Insight", "Risk Explanation", "Job Market Insights", "Recommended Courses").
    """
    
    try:
        api_key = os.environ.get("GEMINI_API_KEY", "").replace("key=", "").strip()
        if not api_key:
             return {"response": "System Error: GEMINI_API_KEY is missing."}
             
        full_prompt = f"System Instructions: {system_prompt}\\n\\nUser Question: {user_msg}"
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
        payload = {
            "contents": [{"parts": [{"text": full_prompt}]}]
        }
        res = requests.post(url, json=payload, timeout=10)
        
        if res.status_code != 200:
             return {"response": f"API Error {res.status_code}: {res.text}"}
             
        data = res.json()
        try:
            return {"response": data["candidates"][0]["content"]["parts"][0]["text"]}
        except (KeyError, IndexError):
            return {"response": f"Unexpected API Response format: {data}"}
            
    except Exception as e:
        print("GEMINI ERROR:", e)
        return {"response": f"ERROR: {str(e)}"}
