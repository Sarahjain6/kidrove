# 🚀 Kidrove – AI & Robotics Summer Workshop Landing Page

A full-stack workshop landing page built with **React.js** (frontend) and **Express.js** (backend), designed in the spirit of [kidrove.com](https://www.kidrove.com).

---

## 🖥️ Live Demo
> _Deploy to Vercel (client) + Railway/Render (server) and add links here._

## 📁 GitHub Repository
> _Add your repo link here._

---

## ✨ Features

### Frontend (React.js)
- **Hero Section** – Workshop title, description, animated CSS robot, stat cards, Enroll Now CTA
- **Workshop Details** – 5 detail cards (age, duration, mode, fee, start date) + 4-week curriculum strip
- **Learning Outcomes** – 6 outcome cards with hover animations
- **FAQ Section** – 5 accordion FAQs with smooth open/close
- **Registration Form** – Name, Email, Phone with real-time validation, loading state, and success screen
- Fully **responsive** (mobile, tablet, desktop)
- Scroll-aware sticky **Navbar**

### Backend (Express.js)
- `POST /api/enquiry` – accepts `{ name, email, phone }`, validates with `express-validator`, persists to **MongoDB** (optional), returns structured JSON
- `GET /api/health` – health check endpoint
- Graceful fallback when MongoDB URI is not set

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- MongoDB Atlas account (optional)

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/kidrove-workshop.git
cd kidrove-workshop

# Install all dependencies
npm run install:all
```

### Configure environment

```bash
cd server
cp .env.example .env
# Edit .env and add your MONGO_URI if desired
```

### Run in development

```bash
# From root — starts both server (port 5000) and client (port 3000)
npm install -D concurrently   # one-time
npm run dev
```

Visit `http://localhost:3000`

---

## 📡 API Reference

### `POST /api/enquiry`

**Request body:**
```json
{
  "name": "Riya Sharma",
  "email": "parent@example.com",
  "phone": "9876543210"
}
```

**Success response (201):**
```json
{
  "success": true,
  "message": "Thanks, Riya Sharma! You've successfully registered..."
}
```

**Validation error (422):**
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [
    { "field": "phone", "message": "Please provide a valid 10-digit Indian mobile number." }
  ]
}
```

---

## 📝 Submission Note (100–150 words)

### Approach

I structured the project as two independent packages — a React SPA (client) and an Express API (server) — connected via a proxy in development. On the design side, I chose an electric indigo + neon yellow palette with Nunito as the display typeface, making the page feel energetic and child-friendly without being garish. Each section is its own component with scoped CSS, keeping concerns separated. The registration form uses a validate-on-blur pattern so errors appear as users interact, not all at once on submit. The Express API uses `express-validator` for server-side validation and `mongoose` for optional MongoDB persistence, gracefully degrading to console logging when no DB is configured.

### What I'd improve with more time
- Add **TypeScript** across both client and server
- Migrate styles to **Tailwind CSS** for faster iteration
- Add **unit tests** (Jest + React Testing Library for the form, Supertest for the API)
- Add an **admin dashboard** to view enquiries and export to CSV
- Integrate **Razorpay** payment flow for the ₹2,999 fee
- Add **email confirmation** via Nodemailer/Resend after successful registration

---

## 🏗️ Project Structure

```
kidrove-workshop/
├── client/                    # React frontend
│   ├── public/index.html
│   └── src/
│       ├── App.js
│       ├── index.js / index.css
│       └── components/
│           ├── Navbar.js + .css
│           ├── Hero.js + .css
│           ├── WorkshopDetails.js + .css
│           ├── LearningOutcomes.js + .css
│           ├── FAQ.js + .css
│           ├── RegistrationForm.js + .css
│           └── Footer.js + .css
├── server/                    # Express backend
│   ├── index.js               # Main server + /api/enquiry
│   ├── .env.example
│   └── package.json
└── package.json               # Root scripts (concurrently)
```

---

## 🎨 Design Decisions

| Token | Value |
|-------|-------|
| Primary | `#4F46E5` Electric Indigo |
| Accent | `#FACC15` Neon Yellow |
| Display font | Nunito 900 |
| Body font | Space Grotesk |
| Border radius | 8px → 32px scale |

**Signature element:** An animated CSS-only robot in the hero — built entirely from `div`s and `keyframe` animations — that blinks, waves its arms, and pulses a screen display. It embodies the workshop's spirit without requiring any image assets.
