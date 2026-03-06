from pydantic import BaseModel, Field
from typing import List, Optional

# --- Layer 1 Models (Market Data) ---
class HiringTrend(BaseModel):
    category: str
    city: str
    trend_percentage: float
    time_range: str

class SkillIntelligence(BaseModel):
    skill_name: str
    status: str # "rising", "declining"
    gap_score: int

class JobVulnerability(BaseModel):
    role: str
    city: str
    vulnerability_index: int
    signals: List[str]

# --- Layer 2 Models (Worker Profile) ---
class WorkerProfile(BaseModel):
    job_title: str = Field(..., description="Current Job Title")
    city: str = Field(..., description="City of residence")
    experience_years: int = Field(..., description="Years of experience")
    write_up: str = Field(..., description="100-200 word summary of tasks and aspirations", min_length=10)

class ReskillingStep(BaseModel):
    week: str
    course_name: str
    platform: str
    duration_hours: int
    link: str

class WorkerProfileSummary(BaseModel):
    extracted_skills: List[str]
    missing_skills: List[str]
    industry: str

class WorkerResult(BaseModel):
    profile_summary: Optional[WorkerProfileSummary] = None
    risk_score: int
    risk_level: str
    risk_factors: List[str]
    target_role: str
    reskilling_path: List[ReskillingStep]

# --- Chat Models ---
class ChatMessage(BaseModel):
    role: str # "user" or "assistant"
    content: str
    
class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage] = []
    worker_profile: Optional[WorkerProfile] = None
    language: str = "en" # "en" or "hi"
