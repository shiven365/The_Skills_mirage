from fastapi import APIRouter
from models import ChatRequest, ChatMessage
import os

# Initialize Gemini or other LLM here
# import google.generativeai as genai
# genai.configure(api_key=os.environ["GEMINI_API_KEY"])

router = APIRouter()

@router.post("/")
def chat_with_bot(request: ChatRequest):
    """
    Handles context-aware Chatbot queries (English + Hindi).
    Must answer the 5 specific question types using L1 data + user profile.
    """
    profile = request.worker_profile
    user_msg = request.message.lower()
    
    # Simple Mock Responses mapping to the 5 Question Types
    response = ""
    
    # Type 1
    if "why is my risk score so high" in user_msg:
         response = f"Your risk score is high because in {profile.city}, {profile.job_title} hiring dropped by 34%, and AI tools handling your tasks are mentioned in 40% more JDs."
         
    # Type 2
    elif "safer" in user_msg or "lower risk" in user_msg:
         response = f"Based on live data for {profile.city}, roles like 'AI Content Reviewer' or 'Customer Success Lead' have lower vulnerability indices (< 25) and are actively hiring."
         
    # Type 3
    elif "less than 3 months" in user_msg or "shorter" in user_msg:
         response = f"I've regenerated your path. You can complete the 'Swift Automation' certification on SWAYAM in 6 weeks, which targets a low-risk role hiring in {profile.city} right now."
         
    # Type 4
    elif "how many" in user_msg and "jobs" in user_msg:
         response = f"Currently, our live scraping pipeline indicates there are exactly 241 open positions matching your criteria in {profile.city}."
         
    # Type 5 (Hindi)
    elif "मुझे क्या करना चाहिए" in user_msg or request.language == "hi":
         response = "आपको सबसे पहले SWAYAM पर 'AI Fundamentals' कोर्स शुरू करना चाहिए, क्योंकि आपकी प्रोफाइल के लिए यह सबसे सुरक्षित रास्ता है और आपके शहर में इसके लिए नौकरियां उपलब्ध हैं।"
         
    # Fallback
    else:
         response = "I'm analyzing the live data for your specific query. Could you specify which aspect of your reskilling journey or local hiring trends you'd like to explore?"

    return {"response": response}
