# Gaurav Pawar — Personal Portfolio

> **Django + Three.js portfolio website**

An interactive personal portfolio built to present my software-development journey, experience, projects and technical interests through a responsive web experience.

## ✨ Highlights

- Interactive Three.js visual background
- Responsive, mobile-first UI
- Scroll-spy and smooth navigation
- Structured experience, education, skills and project sections
- Reusable UI components and utility styles
- Django-powered application structure
- Downloadable resume asset
- Accessibility-conscious semantic HTML

## 🧱 Architecture

```text
Django
├── templates/       → page structure
├── static/css/      → design system & styling
├── static/js/       → interaction & Three.js scene
├── static/images/   → project/media assets
└── main/            → application logic
```

## 🛠️ Stack

`Python` · `Django` · `HTML` · `CSS` · `JavaScript` · `Three.js`

## 🚀 Run locally

```bash
git clone https://github.com/GAURAV142004/Personal_Portfolio.git
cd Personal_Portfolio/Downloads/New\ folder/portfolio
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py runserver
```

On Windows, activate the environment with:

```powershell
.venv\Scripts\activate
```

Then open `http://127.0.0.1:8000/`.

## 🔐 Configuration & safety

- Keep secrets in environment variables.
- Never commit `.env`, local databases or credentials.
- Replace placeholder resume/media assets before deployment.
- Review Django `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS` and database configuration for production.

## 📌 Portfolio context

This repository is the implementation of my personal portfolio website. My current professional focus is **software engineering, enterprise automation, backend/API development, AI systems and cloud technologies**.

The website itself is intentionally kept separate from the GitHub profile README so each serves a different purpose: the profile communicates **who I am and what I build**, while this repository contains the **portfolio application's implementation**.
