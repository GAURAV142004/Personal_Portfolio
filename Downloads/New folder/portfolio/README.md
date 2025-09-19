# Interactive Portfolio Website

This project is a modern, interactive portfolio website built with Django featuring:
- Interactive 3D background elements powered by Three.js
- Neon glow effects and modern UI design
- Responsive layout for all devices
- Professional sections for showcasing skills and projects

## Features
- Modern dark / neon gradient theme with accessible contrast
- Animated 3D particle canvas (Three.js) with layered glassmorphism cards
- Responsive mobile-first layout and sticky, translucent navigation bar
- Scroll‑spy highlighting & smooth in-page navigation
- Structured sections: About (hero), Skills (chip groups), Experience (timeline), Education, Projects (responsive cards), Contact (form)
- Reusable design system (cards, buttons, chips, tags) & utility classes
- Lightweight JS for UX only (no heavy frontend framework required)
- Printable / downloadable resume asset

## Project Structure
- `static/images/` — Project preview assets (SVG/placeholder backgrounds)
- `static/assets/resume.pdf` — Downloadable resume placeholder
- `static/css/style.css` — Core layout, components & theme
- `static/css/neon.css` — Extra neon glow utilities (optional)
- `static/js/portfolio3d.js` — Three.js scene bootstrap
- `static/js/main.js` — Navigation toggle, scroll spy, smooth scroll
- `templates/base.html` — Master layout (header/footer/scripts)
- `templates/home.html` — Portfolio content extending base

## Setup Instructions
1. Ensure Python 3.10+ is installed
2. Clone this repository
3. Install dependencies: `pip install django`
4. Run the development server: `python manage.py runserver`
5. Visit http://127.0.0.1:8000/ in your browser

## VS Code Tasks
This project includes VS Code tasks for common operations:
- **Django: Run Development Server** - Start the Django development server
- **Django: Make Migrations** - Create database migrations
- **Django: Migrate** - Apply migrations to the database
- **Django: Create Superuser** - Create an admin user

## Customization Guide
1. Branding: Update the `brand` link text in `base.html`.
2. Palette: Adjust CSS variables in `:root` inside `static/css/style.css`.
3. Skills: Modify skill chips in the `skill-groups` section of `home.html`.
4. Projects: Duplicate a `.project.card` block and update image + tags.
5. 3D Background: Enhance logic in `portfolio3d.js` (e.g., add models, orbit controls).
6. Resume: Replace `static/assets/resume.pdf` with your actual CV.

## Accessibility & Performance
- Uses semantic landmarks (header, main, footer, nav, section) for screen readers.
- Focus states preserved via native browser plus high-contrast accents.
- Avoids large blocking assets; images are lightweight SVG placeholders.
- Smooth scrolling & scroll spy degrade gracefully when JS disabled.

## Roadmap (Optional Enhancements)
- Add blog / articles section with markdown rendering
- Integrate a contact form backend (Email service / Django Form)
- Add light theme toggle (CSS variable switch)
- Replace placeholder project images with real optimized media
- Integrate analytics (respecting privacy)

## License
This portfolio scaffold is provided as-is. You may adapt and use it for personal or commercial portfolio purposes. Attribution appreciated but not required.

