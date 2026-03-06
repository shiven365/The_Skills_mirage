import json
import sqlite3
import re
from sklearn.feature_extraction.text import TfidfVectorizer

INPUT_FILE = "course_extractions_20.json"
DB_FILE = "courses.db"

# Placeholder for Gemini API
GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE"


# -----------------------------
# CLEAN TEXT
# -----------------------------
def clean_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    return text


# -----------------------------
# EXTRACT KEYWORDS
# -----------------------------
def extract_keywords(text, top_k=6):

    text = clean_text(text)

    vectorizer = TfidfVectorizer(
        stop_words="english",
        max_features=100
    )

    tfidf = vectorizer.fit_transform([text])

    scores = zip(
        vectorizer.get_feature_names_out(),
        tfidf.toarray()[0]
    )

    sorted_words = sorted(scores, key=lambda x: x[1], reverse=True)

    keywords = [w[0] for w in sorted_words[:top_k]]

    return keywords


# -----------------------------
# LOAD DATASET
# -----------------------------
with open(INPUT_FILE, "r", encoding="utf-8") as f:
    courses = json.load(f)

print("Loaded courses:", len(courses))


# -----------------------------
# CREATE DATABASE
# -----------------------------
conn = sqlite3.connect(DB_FILE)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_name TEXT,
    instructor TEXT,
    provider TEXT,
    duration TEXT,
    abstract TEXT,
    keywords TEXT,
    course_url TEXT
)
""")

# Index for faster searching
cursor.execute("CREATE INDEX IF NOT EXISTS idx_keywords ON courses(keywords)")

conn.commit()


# -----------------------------
# PROCESS DATASET
# -----------------------------
for course in courses:

    course_name = course.get("course_name", "")
    instructor = course.get("instructor", "")
    abstract = course.get("abstract", "")
    course_url = course.get("course_url", "")

    provider = "NPTEL"

    duration = ""

    try:
        duration = (
            course["course_timeline"]["course_duration"]["start_date"]
            + " - " +
            course["course_timeline"]["course_duration"]["end_date"]
        )
    except:
        duration = ""

    keywords = extract_keywords(abstract)

    keywords_str = ",".join(keywords)

    cursor.execute("""
    INSERT INTO courses
    (course_name, instructor, provider, duration, abstract, keywords, course_url)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        course_name,
        instructor,
        provider,
        duration,
        abstract,
        keywords_str,
        course_url
    ))

conn.commit()
conn.close()

print("Courses stored successfully in SQLite")