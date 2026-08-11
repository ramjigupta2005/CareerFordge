# 🚀 Career Forge

### AI-Powered Career Development Platform

**Career Forge** is a full-stack AI-powered career platform designed to help students and job seekers prepare for their careers from a single place. It provides tools for resume building, AI-generated cover letters, interview preparation, and career management.

🌐 **Live Demo:** https://career-fordge.vercel.app/

---

## ✨ Features

### 📊 Career Dashboard

A centralized dashboard to manage your career preparation and quickly access all available career tools.

### 📄 AI Resume Builder

Create professional, structured resumes with an AI-assisted workflow.

* Create and edit resumes
* Organize professional information
* Generate career-focused content
* Build job-ready resumes

### ✉️ AI Cover Letter Generator

Generate personalized cover letters based on your profile and target job.

* AI-generated content
* Job-specific customization
* Professional formatting
* Faster application preparation

### 🎤 Interview Preparation

Prepare for interviews with AI-assisted interview practice.

* Technical interview preparation
* HR and behavioral questions
* Role-oriented questions
* Interview practice

### 🔐 Secure Authentication

User authentication and account management powered by **Clerk**.

### 🤖 AI Integration

AI is integrated into the platform to assist users with career-related tasks and content generation.

### 📱 Responsive UI

Designed to provide a smooth experience across:

* Desktop
* Laptop
* Tablet
* Mobile

---

## 🛠️ Tech Stack

| Category        | Technologies            |
| --------------- | ----------------------- |
| Frontend        | Next.js, React.js       |
| Styling         | Tailwind CSS, Shadcn/UI |
| Backend         | Next.js, Node.js        |
| Database        | PostgreSQL              |
| ORM             | Prisma                  |
| Authentication  | Clerk                   |
| AI              | Generative AI APIs      |
| Deployment      | Vercel                  |
| Version Control | Git, GitHub             |

---

## 🏗️ Architecture

```text
                         ┌──────────────────┐
                         │      User        │
                         └────────┬─────────┘
                                  │
                                  ▼
                         ┌──────────────────┐
                         │ Authentication   │
                         │     Clerk        │
                         └────────┬─────────┘
                                  │
                                  ▼
                         ┌──────────────────┐
                         │    Dashboard     │
                         └────────┬─────────┘
                                  │
              ┌───────────────────┼───────────────────┐
              │                   │                   │
              ▼                   ▼                   ▼
       ┌────────────┐     ┌──────────────┐    ┌──────────────┐
       │   Resume   │     │ Cover Letter │    │  Interview   │
       │   Builder  │     │   Generator  │    │ Preparation  │
       └─────┬──────┘     └──────┬───────┘    └──────┬───────┘
             │                   │                   │
             └───────────────────┼───────────────────┘
                                 ▼
                        ┌──────────────────┐
                        │    AI Services   │
                        └────────┬─────────┘
                                 │
                                 ▼
                        ┌──────────────────┐
                        │ Career Resources │
                        └──────────────────┘
                                 │
                                 ▼
                        ┌──────────────────┐
                        │ PostgreSQL +     │
                        │     Prisma       │
                        └──────────────────┘
```

---

## 📂 Project Structure

```text
career-forge/
│
├── app/
│   ├── (main)/
│   │   ├── dashboard/
│   │   ├── resume/
│   │   ├── ai-cover-letter/
│   │   ├── interview/
│   │   └── ...
│   │
│   ├── api/
│   │   └── ...
│   │
│   ├── layout.jsx
│   └── page.jsx
│
├── components/
│   ├── ui/
│   └── ...
│
├── lib/
│   └── ...
│
├── prisma/
│   └── schema.prisma
│
├── public/
│
├── .env
├── package.json
├── next.config.js
└── README.md
```

> Folder names may vary depending on the current version of the project.

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js 18+
* npm
* PostgreSQL
* Git

---

### 1. Clone the repository

```bash
git clone https://github.com/your-username/career-forge.git
```

### 2. Navigate to the project

```bash
cd career-forge
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="your_postgresql_database_url"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"

AI_API_KEY="your_ai_api_key"
```

> Never commit your `.env` file or expose API keys publicly.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Run database migrations

```bash
npx prisma migrate dev
```

### 7. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🔄 Application Workflow

```text
User
  │
  ▼
Sign Up / Login
  │
  ▼
Career Dashboard
  │
  ├──► Resume Builder
  │
  ├──► AI Cover Letter
  │
  └──► Interview Preparation
           │
           ▼
        AI Services
           │
           ▼
    Personalized Output
           │
           ▼
       User Profile
```

---

## 🎯 Problem Statement

Students and fresh graduates often use multiple platforms for different stages of their job search.

They need separate tools for:

* Resume creation
* Cover letters
* Interview preparation
* Career planning
* Managing career information

This makes the preparation process fragmented and time-consuming.

### 💡 Career Forge Solution

Career Forge combines these essential career workflows into a single platform and uses AI to automate and personalize repetitive career preparation tasks.

---

## 🌟 Why Career Forge?

* **One platform** for multiple career tools
* **AI-assisted** career preparation
* **Personalized** content generation
* **Modern and responsive** interface
* **Secure authentication**
* **Scalable full-stack architecture**
* **Cloud deployed** with Vercel

---

## 🚀 Deployment

Career Forge is deployed on **Vercel**.

### Production

🌐 https://career-fordge.vercel.app/

To create a production build locally:

```bash
npm run build
```

For automatic deployments, connect the GitHub repository to Vercel. Every push to the configured production branch can trigger a new deployment.

---

## 🔮 Future Improvements

* [ ] AI-powered ATS Resume Score
* [ ] Job description → Resume optimization
* [ ] AI Mock Interviews
* [ ] Job recommendation system
* [ ] Job application tracker
* [ ] LinkedIn profile optimization
* [ ] Personalized career roadmap
* [ ] Skill-gap analysis
* [ ] Company-specific interview preparation
* [ ] Resume PDF export
* [ ] Application reminders
* [ ] Career analytics dashboard

---

## 🧠 Key Learning Outcomes

Through this project, I gained practical experience in:

* Full-stack application development
* Next.js and React
* Database management with PostgreSQL
* Prisma ORM
* Authentication using Clerk
* AI API integration
* REST/API development
* Responsive UI design
* Component-based architecture
* Git and GitHub
* Production deployment using Vercel

---

## 📸 Screenshots

Add screenshots of the major sections here:

```text
screenshots/
├── landing-page.png
├── dashboard.png
├── resume-builder.png
├── cover-letter.png
└── interview.png
```

Example:

```markdown
![Career Forge Dashboard](./screenshots/dashboard.png)
```

---

## 👨‍💻 Author

### Ramji Gupta

**B.Tech Computer Science & Engineering**

Career Forge was developed as a full-stack project to explore the practical use of **AI, modern web technologies, databases, authentication, and cloud deployment** in solving real-world career preparation problems.

---

## ⭐ Show Your Support

If you found this project interesting, consider giving it a ⭐ on GitHub.

---

## 📄 License

This project is intended for educational and portfolio purposes.
