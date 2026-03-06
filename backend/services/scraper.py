import requests
from bs4 import BeautifulSoup
import time
import random
import threading
from datetime import datetime, timedelta
from database import SessionLocal, JobListing

class NaukriScraper:
    def __init__(self):
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36',
            'Accept-Language': 'en-US,en;q=0.9',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        }
        self.is_running = False

    def _fetch_page(self, url):
        try:
            time.sleep(random.uniform(1.0, 3.5))
            response = requests.get(url, headers=self.headers, timeout=30)
            if response.status_code == 200:
                return response.text
            else:
                print(f"[{response.status_code}] Failed to fetch {url}")
                return None
        except requests.exceptions.Timeout:
            print(f"Timeout fetching {url}. Naukri bot-protection might be active.")
            return None
        except Exception as e:
            print(f"Error fetching {url}: {e}")
            return None
            return None

    def scrape_and_store(self):
        db = SessionLocal()
        roles = [
            ("BPO Voice", "Pune", "BPO & Call Centre"),
            ("Software Engineer", "Bangalore", "IT & Software"),
            ("Customer Support", "Indore", "BPO & Call Centre"),
            ("Data Analyst", "Jaipur", "IT & Data Science"),
            ("Sales Executive", "Mumbai", "Sales"),
            ("HR Manager", "Delhi", "HR & Admin"),
            ("Data Entry Operator", "Pune", "Administration"),
            ("Content Writer", "Delhi", "Media & Content"),
            ("Financial Analyst", "Mumbai", "Finance"),
            ("Software Architect", "Hyderabad", "IT & Software")
        ]
        
        for role, city, sector in roles:
            # Attempt to scrape real data
            jobs = self._fetch_jobs_for_query(role, city, sector)
            
            # Only use real scraped data, skip if blocked or zero results
            if not jobs:
                continue
               
            for j in jobs:
                # Upsert or ignore duplicates
                exists = db.query(JobListing).filter(
                    JobListing.title == j['title'],
                    JobListing.company == j['company'],
                    JobListing.city == j['city']
                ).first()
                if not exists:
                    job_db = JobListing(**j)
                    db.add(job_db)
            try:
                db.commit()
            except Exception as e:
                db.rollback()
                print(f"DB Error: {e}")
                
            # Sleep to prevent rapid blocking
            time.sleep(random.uniform(2, 5))
            
        db.close()
        print(f"[{datetime.utcnow().strftime('%H:%M:%S')}] Scraper cycle completed.")

    def _fetch_jobs_for_query(self, query, location, sector):
        formatted_query = query.replace(" ", "-").lower()
        formatted_loc = location.replace(" ", "-").lower() if location else ""
        url = f"https://www.naukri.com/{formatted_query}-jobs-in-{formatted_loc}"
        
        html = self._fetch_page(url)
        if not html: return []
        
        soup = BeautifulSoup(html, 'html.parser')
        jobs = []
        job_articles = soup.find_all('article', class_='jobTuple')
        if not job_articles:
            return []
            
        for article in job_articles:
            try:
                title_elem = article.find('a', class_='title')
                company_elem = article.find('a', class_='subTitle')
                exp_elem = article.find('li', class_='experience')
                salary_elem = article.find('li', class_='salary')
                skills_elems = article.find_all('li', class_='dot')
                
                title = title_elem.text.strip() if title_elem else query
                company = company_elem.text.strip() if company_elem else "Unknown"
                exp = exp_elem.text.strip() if exp_elem else "1-3 Yrs"
                salary = salary_elem.text.strip() if salary_elem else "Not disclosed"
                skills = [s.text.strip() for s in skills_elems] if skills_elems else []
                
                jobs.append({
                    'title': title,
                    'company': company,
                    'city': location,
                    'sector': sector,
                    'skills': skills,
                    'experience_req': exp,
                    'salary': salary,
                    'posted_date': datetime.utcnow().strftime("%Y-%m-%d"),
                    'scraped_at': datetime.utcnow()
                })
            except Exception:
                continue
        return jobs


    def start_background_scraping(self):
        if self.is_running:
            return
        self.is_running = True
        
        def loop():
            print("Background Scraper Started. Fetching LIVE job data only...")
            try:
                self.scrape_and_store()
            except Exception as e:
                print(f"Scraper error: {e}")
                
            # Then loop every 1 hour (3600 seconds)
            while True:
                time.sleep(3600)
                try:
                    self.scrape_and_store()
                except Exception as e:
                    print(f"Scraper error: {e}")
                
        thread = threading.Thread(target=loop, daemon=True)
        thread.start()

scraper_service = NaukriScraper()
