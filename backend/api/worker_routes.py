from fastapi import APIRouter
from models import WorkerProfile, WorkerResult, ReskillingStep
import random

router = APIRouter()

@router.post("/process", response_model=WorkerResult)
def process_worker_profile(profile: WorkerProfile):
    """
    Takes the worker profile (especially the write-up) and maps it against
    live L1 Market Data to generate a Risk Score and Reskilling Path.
    """
    # Demonstration Logic (in a real scenario, this would call an LLM with L1 data)
    title = profile.job_title.lower()
    city = profile.city
    
    # Simple heuristic for demo based on presentation example
    if "bpo" in title or "call" in title or "support" in title:
        risk_score = 74 + random.randint(0, 15) # High risk
        target_role = "AI Content Reviewer"
        risk_factors = [
            f"{title.capitalize()} hiring -34% in {city}",
            "AI tool mentions in JDs +40%",
            "vs peers: top 15% at-risk"
        ]
        reskilling_path = [
            ReskillingStep(week="Wk 1-3", course_name="NPTEL Data Basics", platform="IIT Madras", duration_hours=18, link="https://nptel.ac.in"),
            ReskillingStep(week="Wk 4-5", course_name="SWAYAM AI Fundamentals", platform="SWAYAM", duration_hours=10, link="https://swayam.gov.in"),
            ReskillingStep(week="Wk 6-8", course_name="PMKVY Digital Mktg", platform="Nagpur Centre", duration_hours=30, link="https://pmkvyofficial.org"),
        ]
        risk_level = "HIGH RISK"
    else:
        risk_score = random.randint(10, 40) # Lower risk
        target_role = f"Senior {title.capitalize()}"
        risk_factors = [
            f"Stable demand for {title} in {city}",
            "Requires human-in-the-loop validation"
        ]
        reskilling_path = [
            ReskillingStep(week="Wk 1-2", course_name="Advanced Tooling", platform="SWAYAM", duration_hours=10, link="https://swayam.gov.in")
        ]
        risk_level = "LOW RISK"

    return WorkerResult(
        risk_score=risk_score,
        risk_level=risk_level,
        risk_factors=risk_factors,
        target_role=target_role,
        reskilling_path=reskilling_path
    )
