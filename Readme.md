# 🚀 Full Stack Job Hiring Platform

A complete Job Hiring Portal built with:

- 🔹 Django
- 🔹 GraphQL
- 🔹 JWT Authentication
- 🔹 React (Vite)
- 🔹 Tailwind CSS
- 🔹 SQLite (for MVP)

This project allows users to:

- Sign up
- Log in
- View available jobs
- Apply to jobs
- Upload resume
- Secure JWT authentication
- Protected routes
- Custom Tailwind alerts
- Modal-based job application

---

# 🏗️ Project Architecture

## Backend
- Django
- Graphene-Django
- django-graphql-jwt
- SQLite
- File upload stored in `/media/resumes/`

## Frontend
- React (Vite)
- React Router
- Tailwind CSS
- GraphQL (graphql-request)

---

# 📁 Project Structure
root/
│
├── backend/
│ ├── accounts/
│ ├── jobs/
│ ├── applications/
│ ├── job_portal/
│ ├── media/
│ └── db.sqlite3
│
├── frontend/
│ ├── src/
│ ├── package.json
│ └── vite.config.js
│
└── README.md



---

# ⚙️ Backend Setup

### 1️⃣ Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate   # Mac/Linux
venv\Scripts\activate      # Windows


root/
│
├── backend/
│ ├── accounts/
│ ├── jobs/
│ ├── applications/
│ ├── job_portal/
│ ├── media/
│ └── db.sqlite3
│
├── frontend/
│ ├── src/
│ ├── package.json
│ └── vite.config.js
│
└── README.md


---

# ⚙️ Backend Setup

### 1️⃣ Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate   # Mac/Linux
venv\Scripts\activate      # Windows

-- Install Dependencies
pip install -r requirements.txt
pip install django graphene-django django-graphql-jwt graphene-file-upload django-cors-headers

-- Run Migrations
python manage.py makemigrations
python manage.py migrate

-- Seed Jobs
python manage.py seed_jobs

-- Run Server
python manage.py runserver

-- Graphql Endpoint
http://127.0.0.1:8000/graphql/