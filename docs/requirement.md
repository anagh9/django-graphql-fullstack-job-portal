# Job Hiring Application Backend Documentation

---

# 1. Business Requirements Document (BRD)

## 1.1 Project Overview

The goal of this project is to build a simple MVP Job Hiring Application Backend where users can:

* Sign up using email and password
* Log in securely
* View available job listings
* Apply to jobs
* Upload resume
* Provide job-related details (CTC, Expected CTC, Notice Period, Comments, Preferred Interview Date)

The system should be simple, scalable, and production-ready for quick deployment.

---

## 1.2 Objectives

* Launch MVP quickly
* Provide secure authentication
* Allow candidates to apply for jobs easily
* Store resumes securely on server
* Maintain structured job application data

---

## 1.3 Scope (MVP Features)

### In Scope

* User Signup (Email + Password)
* User Login (Email + Password)
* JWT Authentication
* View list of all active jobs
* Apply to job
* Upload resume (PDF/DOC/DOCX)
* Store job application details
* GraphQL API
* SQLite database
* File storage inside `/media/`

### Out of Scope (Future Enhancements)

* Admin dashboard
* Email notifications
* Resume parsing
* Interview scheduling automation
* Role-based access (Recruiter/Admin)
* Payment integration

---

## 1.4 User Roles

### 1. Candidate (MVP Role)

* Register account
* Login
* View jobs
* Apply for jobs
* Upload resume
* Track application status (Optional for MVP)

---

## 1.5 Functional Requirements

### FR-1: User Signup

* User must register using email and password
* Email must be unique
* Password must be hashed

### FR-2: User Login

* User logs in with email + password
* JWT token should be generated

### FR-3: View Jobs

* User can fetch all active job listings

### FR-4: Apply for Job

User must provide:

* Current CTC
* Expected CTC
* Notice Period
* Comments
* Preferred Interview Date
* Resume upload

### FR-5: Resume Storage

* Resume stored in `/media/resumes/`
* File path saved in database

---

## 1.6 Non-Functional Requirements

* Secure password hashing
* Token-based authentication
* File upload size limit (e.g., 5MB)
* Basic input validation
* Fast API response time (<300ms locally)

---

# 2. High Level Design (HLD)

## 2.1 Technology Stack

* Backend Framework: Django
* API Layer: GraphQL (Graphene-Django)
* Database: SQLite (sqlite3)
* Authentication: JWT
* File Storage: Local server (`media/` directory)

---

## 2.2 System Architecture

Client (Frontend / Postman)
|
v
GraphQL API Layer
|
v
Django Business Logic
|
v
SQLite Database
|
v
Media Directory (Resume Storage)

---

## 2.3 Application Modules

### 1. Authentication Module

* Signup
* Login
* JWT generation

### 2. Job Module

* List jobs
* Job details

### 3. Application Module

* Apply to job
* Resume upload
* Store application details

---

## 2.4 Database Design (High-Level)

### User

* id
* email (unique)
* password
* created_at

### Job

* id
* title
* description
* location
* min_ctc
* max_ctc
* created_at
* is_active

### JobApplication

* id
* user (FK)
* job (FK)
* current_ctc
* expected_ctc
* notice_period
* comments
* preferred_interview_date
* resume
* status
* created_at

---

## 2.5 Security Design

* Django built-in password hashing
* JWT authentication
* File type validation
* File size validation

---

# 3. Low Level Design (LLD)

## 3.1 Django Project Structure

```
job_portal/
│
├── job_portal/
│   ├── settings.py
│   ├── urls.py
│   └── schema.py
│
├── accounts/
│   ├── models.py
│   ├── schema.py
│   ├── mutations.py
│   └── views.py
│
├── jobs/
│   ├── models.py
│   ├── schema.py
│   └── queries.py
│
├── applications/
│   ├── models.py
│   ├── schema.py
│   └── mutations.py
│
├── media/
│   └── resumes/
│
└── db.sqlite3
```

---

## 3.2 Models (Detailed)

### accounts/models.py

* Custom User Model extending AbstractUser
* Use email as USERNAME_FIELD
* Remove username field

Fields:

* id (AutoField)
* email (EmailField, unique=True)
* password
* created_at (DateTimeField)

---

### jobs/models.py

Fields:

* id
* title (CharField)
* description (TextField)
* location (CharField)
* min_ctc (DecimalField)
* max_ctc (DecimalField)
* is_active (BooleanField default=True)
* created_at (DateTimeField auto_now_add=True)

---

### applications/models.py

Fields:

* id
* user (ForeignKey User)
* job (ForeignKey Job)
* current_ctc (DecimalField)
* expected_ctc (DecimalField)
* notice_period (IntegerField in days)
* comments (TextField, blank=True)
* preferred_interview_date (DateField)
* resume (FileField upload_to='resumes/')
* status (CharField: APPLIED, SHORTLISTED, REJECTED)
* created_at

---

## 3.3 GraphQL Schema Design

### Queries

1. allJobs

   * Returns list of active jobs

2. myApplications

   * Returns logged-in user applications

---

### Mutations

1. signup(email, password)

   * Creates user

2. login(email, password)

   * Returns JWT token

3. applyToJob(
   jobId,
   currentCtc,
   expectedCtc,
   noticePeriod,
   comments,
   preferredInterviewDate,
   resume
   )

   * Creates job application

---

## 3.4 Media Configuration

In settings.py:

* MEDIA_ROOT = os.path.join(BASE_DIR, 'media')
* MEDIA_URL = '/media/'

Ensure proper static/media serving in development.

---

## 3.5 Validation Rules

* Email must be valid format
* Password minimum 8 characters
* Resume file types allowed: pdf, doc, docx
* Resume max size: 5MB
* One user cannot apply twice for same job (Unique constraint)

---

## 3.6 Deployment Plan (Quick MVP)

1. Run migrations
2. Create superuser
3. Add sample jobs
4. Deploy on VPS / EC2
5. Enable DEBUG=False
6. Configure allowed hosts
7. Serve media files properly

---

# 4. Future Enhancements

* Admin panel for recruiters
* Email notifications
* Resume parsing
* Elasticsearch job search
* Role-based access
* Pagination and filtering
* Production DB (PostgreSQL)
* S3 storage for resumes

---

# 5. Conclusion

This MVP backend is designed for quick launch using:

* Django
* GraphQL
* SQLite
* Local file storage

It provides secure authentication, job listing, and resume-based application submission with minimal complexity and clean architecture.
