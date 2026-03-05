import random
from fastapi import APIRouter
from models import HiringTrend, SkillIntelligence, JobVulnerability
from services.scraper import scraper_service
import random

router = APIRouter()

@router.get("/trends", response_model=list[HiringTrend])
def get_hiring_trends():
    """Returns volume trends by category/city/sector over various time horizons."""
    
    # Scrape or generate mock data for multiple job categories and locations
    roles = [
        ("BPO Voice", "Pune"),
        ("Software Engineer", "Bangalore"),
        ("Customer Support", "Indore"),
        ("Data Analyst", "Jaipur"),
        ("Sales Executive", "Mumbai"),
        ("HR Manager", "Delhi")
    ]
    
    results = []
    for role, city in roles:
        count = scraper_service.get_job_count_for_query(role, city)
        
        # Simulate a trend based on role
        if "BPO" in role or "Customer Support" in role or "Data Entry" in role:
            # Traditional roles declining
            raw_trend = -(random.uniform(5.0, 25.0) + (500 - min(count, 500))/100)
            trend = float(f"{raw_trend:.1f}")
        elif "Software" in role or "Data" in role:
            # Tech roles growing
            raw_trend = random.uniform(2.0, 15.0)
            trend = float(f"{raw_trend:.1f}")
        else:
            # Others fluctuating
            raw_trend = random.uniform(-5.0, 8.0)
            trend = float(f"{raw_trend:.1f}")
            
        time_range = random.choice(["30d", "90d", "1y"])
        results.append(
            {"category": f"{role} ({count} live)", "city": city, "trend_percentage": trend, "time_range": time_range}
        )
        
    return results

@router.get("/skills", response_model=list[SkillIntelligence])
def get_skills_intelligence():
    """Returns top rising and declining skills week-over-week + Skill gap map."""
    return [
        {"skill_name": "GenAI Prompting", "status": "rising", "gap_score": 85},
        {"skill_name": "Cloud Architecture", "status": "rising", "gap_score": 92},
        {"skill_name": "Python Automation", "status": "rising", "gap_score": 75},
        {"skill_name": "Data Analysis (PowerBI)", "status": "rising", "gap_score": 68},
        {"skill_name": "Manual Data Entry", "status": "declining", "gap_score": 10},
        {"skill_name": "Outbound Telecalling", "status": "declining", "gap_score": 5},
        {"skill_name": "Basic Bookkeeping", "status": "declining", "gap_score": 15},
        {"skill_name": "Routine Quality Check", "status": "declining", "gap_score": 20},
    ]

@router.get("/vulnerability", response_model=list[JobVulnerability])
def get_vulnerability_index():
    """Returns AI Vulnerability Index (0-100) based on hiring decline, AI tools, replacement ratios."""
    return [
        {"role": "BPO Voice", "city": "Pune", "vulnerability_index": 87, "signals": ["Hiring down 34%", "AI voice agents adoption +40%"]},
        {"role": "Data Entry Operator", "city": "Jaipur", "vulnerability_index": 92, "signals": ["Automated OCR tools widely available", "Job volume down 20%"]},
        {"role": "Customer Support L1", "city": "Indore", "vulnerability_index": 78, "signals": ["Chatbot resolution up to 60%", "Shrinking team sizes"]},
        {"role": "Content Writer", "city": "Delhi", "vulnerability_index": 65, "signals": ["LLM generation replacing basic copy", "Shift towards editing roles"]},
        {"role": "Financial Analyst L1", "city": "Mumbai", "vulnerability_index": 55, "signals": ["Automated reporting tools in use", "Need for interpretation remains"]},
        {"role": "Data Analyst (AI Tools)", "city": "Bangalore", "vulnerability_index": 18, "signals": ["Hiring up 25%", "AI tools acting as copilot", "High strategic value"]},
        {"role": "Software Architect", "city": "Hyderabad", "vulnerability_index": 12, "signals": ["High complexity tasks", "Design thinking required"]},
    ]
