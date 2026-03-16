# Skills Mirage – Workforce Intelligence System

An AI-powered workforce intelligence platform that analyzes historical job datasets and live job market data to detect hiring trends, skill demand shifts, and automation risks. The system helps identify emerging roles, declining jobs, and workforce skill gaps using data analytics and visualization.

---

# Overview

Skills Mirage is designed to provide **labor market intelligence** by comparing historical job datasets with live scraped job postings. By analyzing hiring patterns, skill demand, and industry trends, the system generates insights that help workers, organizations, and policymakers understand workforce transformation in the AI era.

The platform processes job data, extracts key attributes such as skills, roles, and locations, and visualizes trends through interactive dashboards.

---

# Key Features

### 1. Hiring Trends Analysis

* Analyze job demand by **city, sector, and industry**
* Compare **historical job data vs live job postings**
* Identify regions and sectors with increasing or declining hiring activity

### 2. Skills Demand & Gap Analysis

* Extract skills from job descriptions using NLP
* Identify **top emerging skills**
* Detect **declining skills**
* Analyze skill demand vs workforce supply

### 3. AI Vulnerability Index

* Calculate automation risk score **(0–100)**
* Identify job roles likely to decline due to AI adoption
* Detect workforce displacement signals

### 4. Job Market Evolution

* Compare **2019 job market dataset vs current job postings**
* Detect new emerging roles such as:

  * AI Engineer
  * Machine Learning Engineer
  * Data Scientist

### 5. Interactive Data Visualization

* Hiring trends line charts
* Job demand comparison graphs
* Skill demand heatmaps
* Automation risk dashboards

---

# System Architecture

```
Historical Dataset (Naukri 2019)
            │
            ▼
     Data Cleaning & Processing
            │
            ▼
      Skill & Role Extraction (NLP)
            │
            ▼
      Job Market Trend Analysis
            │
            ▼
      AI Vulnerability Index
            │
            ▼
      Interactive Dashboard
```

---

# Dataset

The project uses:

**Historical Dataset**

* Naukri job dataset (2019)
* ~30,000 job postings
* Attributes include:

  * Job Title
  * Location
  * Key Skills
  * Industry
  * Salary
  * Experience

**Live Dataset**

* Scraped job postings from Naukri
* Used for real-time job market comparison

---

# Tech Stack

**Programming**

* Python

**Data Processing**

* Pandas
* NumPy

**Web Scraping**

* BeautifulSoup
* Requests

**Natural Language Processing**

* spaCy / NLP libraries

**Data Visualization**

* Matplotlib
* Plotly
* Streamlit / Dashboard framework

---

# Key Visualizations

The system generates multiple analytics dashboards:

* Hiring Trends by City
* Job Demand Evolution (2019 vs Current)
* Skill Demand vs Supply Gap
* Declining vs Emerging Job Roles
* Automation Risk Signals

---

# Example Insights

Example analysis produced by the system:

* Data Entry jobs declined significantly since 2019
* AI-related roles such as Machine Learning Engineer are rapidly increasing
* Demand for skills like Python, Machine Learning, and AI tools is rising

These insights highlight workforce transformation due to automation and digitalization.

---

# Installation

Clone the repository

```
git clone https://github.com/your-username/skills-mirage.git
```

Navigate to the project folder

```
cd skills-mirage
```

Install dependencies

```
pip install -r requirements.txt
```

Run the project

```
python app.py
```

---

# Future Improvements

* Real-time job market monitoring
* AI-powered career recommendations
* Worker reskilling suggestions
* Employer talent gap analysis
* Predictive job market forecasting

---

# Project Motivation

Rapid advancements in AI and automation are transforming the global workforce. Many job roles are evolving or disappearing while new skill requirements emerge. This project aims to provide data-driven insights to help individuals and organizations adapt to these changes.



