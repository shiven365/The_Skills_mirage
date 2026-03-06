import requests
import json

payload = {
    "message": "Why is my risk score so high? How many jobs exist for my domain in my city?",
    "worker_profile": {
        "job_title": "BPO Executive",
        "city": "Pune",
        "experience_years": 2,
        "write_up": "I handle outbound sales calls and answer email tickets using Zendesk."
    },
    "language": "en"
}

try:
    res = requests.post("http://127.0.0.1:8000/api/chat/", json=payload)
    print("STATUS:", res.status_code)
    try:
        print("RESPONSE JSON:", json.dumps(res.json(), indent=2))
    except:
        print("RESPONSE TEXT:", res.text)
except Exception as e:
    print("FATAL:", e)
