# Deepak P — Cybersecurity Portfolio Website

A modern, high-performance, responsive personal portfolio website designed specifically for a **Cybersecurity Student / Aspiring Cybersecurity Professional**. Built with a clean, dark cybersecurity aesthetic, subtle animations, responsive design, light/dark mode support, and an interactive Caesar Cipher solver demo.

---

## 🚀 Tech Stack

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Custom Cyber Grid & Glassmorphism System
- **Icons**: Lucide React + Reusable SVG Icons
- **Deployment**: Render / Vercel / Netlify / GitHub Pages ready

---

## ⚡ Quick Start (Running Locally)

Follow these steps to run the application on your local machine:

1. **Navigate to project directory**:
   ```bash
   cd deepak-portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

---

## 🛠️ Production Build

To build the project for production:

```bash
npm run build
```

This compiles TypeScript and outputs optimized static files to the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

---

## 🌐 Deploying to Render

This project includes a `render.yaml` configuration for seamless 1-click deployment on [Render](https://render.com).

### Render Setup Instructions:

1. Push this repository to **GitHub**.
2. Log in to [Render Dashboard](https://dashboard.render.com).
3. Click **New +** -> **Static Site**.
4. Connect your GitHub repository.
5. Set the following build settings:
   - **Name**: `deepak-cybersecurity-portfolio`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
6. Click **Create Static Site**.

---

## 📝 How to Replace Your Profile & Data

All personal details, projects, experience, certificates, and social links are centralized in a single clean data file:

📍 **`src/data/portfolioData.ts`**

### 1. Update Profile Info & Links
Open `src/data/portfolioData.ts` and modify the `personalInfo` object:

```typescript
export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Deepak P",
    title: "Cybersecurity Student / Aspiring Security Professional",
    email: "your.real.email@domain.com",       // <-- Edit your email
    github: "https://github.com/yourusername",  // <-- Edit your GitHub URL
    linkedin: "https://linkedin.com/in/yourid", // <-- Edit your LinkedIn URL
    resumeUrl: "/resume.pdf",                   // <-- PDF filename in public/
  },
  ...
```

### 2. Replace the Resume PDF
1. Place your actual resume PDF file inside the **`public/`** folder.
2. Rename it to `resume.pdf` (or update `resumeUrl: "/your-filename.pdf"` in `src/data/portfolioData.ts`).
3. The "Download Resume" and "View Resume" buttons across the site will automatically serve your PDF file.

### 3. Edit Projects & Caesar Cipher Links
In `src/data/portfolioData.ts`, navigate to the `projects` array:

```typescript
{
  id: "caesar-cipher-web-app",
  title: "Caesar Cipher Web Application",
  shortDescription: "A web-based implementation of the Caesar cipher...",
  technologies: ["Python", "HTML", "CSS", "JavaScript"],
  githubUrl: "https://github.com/yourusername/caesar-cipher", // <-- Put your GitHub repo link
  liveDemoUrl: "https://your-demo-url.com",                  // <-- Put your live demo link
  ...
}
```

### 4. Edit Certifications & Digitdefence Internship
In `src/data/portfolioData.ts`, edit the `certifications` and `experiences` arrays to update your internship details at `Digitdefence.com` or add new certificates.

---

## 🎨 Features & Structure

1. **Hero Section**: Intro banner with status indicators, quick action buttons, and direct social links.
2. **About Me**: Professional interests covering Web Security, Ethical Hacking, Network Security, Forensics, and OSINT.
3. **Skills**: Categorized cards (Cybersecurity, Tools, Programming) with tags.
4. **Projects**: Featured Caesar Cipher Web Application with interactive live cipher solver modal + placeholders for Network Traffic Analyzer, CTF writeups, and Web Security projects.
5. **Certifications & Achievements**: Showcase for Digitdefence Internship, Event Horizon 15-Hour CTF, OSINT CTF, and courses.
6. **Experience**: Visual timeline highlighting Cybersecurity Intern role at Digitdefence.com.
7. **CTF & Security Activities**: Dedicated section for CTFs, OSINT labs, and security practice.
8. **Resume**: Clear call-to-action with instant PDF download & interactive online viewer modal.
9. **Contact**: Form with client validation, feedback notifications, and direct contact cards.
10. **Footer**: Simple footer displaying “© 2026 Deepak P. All rights reserved.”

---

## 🔒 License & Copyright

© 2026 Deepak P. All rights reserved.
