import requests
import json

url = "http://127.0.0.1:8000/api/worker/process"

payload = {
    "job_title": "Customer Support Executive",
    "city": "Pune",
    "experience_years": 3,
    "write_up": "I handle daily inbound calls from customers, resolving their issues using our internal CRM tool. I type fast, log tickets, and sometimes help the team lead with Excel reports for weekly metrics. I want to move out of voice support into something more technical or analytical where I don't have to talk to angry customers all day."
}

try:
    print(f"Sending POST to {url}...")
    response = requests.post(url, json=payload, timeout=30)
    print(f"Status Code: {response.status_code}")
    print(json.dumps(response.json(), indent=2))
except Exception as e:
    print(f"Error: {e}")
