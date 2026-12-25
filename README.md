<div align="center">

<!-- Animated Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:252725,50:A65F40,100:252725&height=210&section=header&text=ATELIER%20COAT&fontSize=58&fontColor=F1EBDD&animation=fadeIn&fontAlignY=38&desc=Architectural%20%26%20Residential%20Painting%20Studio&descAlignY=58&descSize=18" width="100%" alt="ATELIER COAT Banner" />

<!-- Animated Typing Subtitle -->
<a href="https://github.com/gary-production-ft/ATELIER-COAT">
  <img src="https://readme-typing-svg.demolab.com?font=Syne&weight=700&size=22&duration=3200&pause=1000&color=A65F40&center=true&vCenter=true&width=720&lines=We+Transform+Spaces.+One+Wall+At+A+Time.;Interactive+Before+%26+After+Surface+Transformations;7-Step+Quotation+Wizard+%2B+WhatsApp+%26+Email+Automation;Full-Stack+React+%2B+TypeScript+%2B+Node.js+%2B+MongoDB" alt="Typing SVG" />
</a>

<br />

<!-- Tech Stack Badges -->
![React](https://img.shields.io/badge/React-19-252725?style=for-the-badge&logo=react&logoColor=F1EBDD)
![TypeScript](https://img.shields.io/badge/TypeScript-5-A65F40?style=for-the-badge&logo=typescript&logoColor=FFFFFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-252725?style=for-the-badge&logo=tailwindcss&logoColor=A8AA87)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Scroll_FX-A65F40?style=for-the-badge&logo=framer&logoColor=FFFFFF)
![Node.js](https://img.shields.io/badge/Node.js-Express-252725?style=for-the-badge&logo=nodedotjs&logoColor=A8AA87)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-252725?style=for-the-badge&logo=mongodb&logoColor=A8AA87)

</div>

---

## ✨ Overview

**ATELIER COAT** is an architectural, editorial painting studio portfolio and lead-automation platform. Designed with a **Warm Ivory (`#F1EBDD`)**, **Charcoal (`#252725`)**, **Terracotta (`#A65F40`)**, and **Sage (`#A8AA87`)** palette, it pairs scroll-driven storytelling with real-world business acquisition workflows.

### 🎨 Key Features

- **Scroll-Driven Editorial Experience**: Top scroll-progress hairline, hero parallax, paint-stroke `clipPath` image reveals, and a scroll-animated 5-step process timeline.
- **Interactive Before / After Slider**: Smooth, touch- and mouse-draggable comparison slider with keyboard arrow support.
- **6 Service Capabilities & Asymmetrical Portfolio**: Category-filtered project showcase with expandable project detail modals and direct service-to-quote pre-selection.
- **7-Step Quotation Enquiry Wizard**: Input validation, `localStorage` draft preservation, optional wall/property photo uploads (`multer`), explicit communication consent, and real backend persistence.
- **Real WhatsApp & Email Automation**:
  - Contextual `https://wa.me/` click-to-chat integration + floating WhatsApp button.
  - Official **Meta WhatsApp Business Cloud API** & **Resend** transactional email templates (customer acknowledgement, owner notification, follow-ups, and site inspection confirmation).
- **Secure Admin Lead Dashboard (`/admin`)**: JWT-authenticated dashboard with lead status counts, status updates, internal notes, site inspection scheduling, and one-click follow-up actions.

---

## 🏗️ Architecture

```text
ATELIER-COAT/
├── client/                 # React + Vite + TypeScript + Tailwind v4 + Framer Motion
│   └── src/
│       ├── animations/     # GPU-friendly Framer Motion variants
│       ├── components/     # Navbar, ScrollProgress, BeforeAfterSlider, FloatingWhatsApp
│       ├── config/         # Centralized business.ts (brand, services, projects, testimonials)
│       ├── pages/          # AdminDashboard (/admin)
│       └── sections/       # Hero, BrandIntro, Capabilities, Projects, Transformation, Process, Quote Wizard, Footer
├── server/                 # Node.js + Express + TypeScript + Zod + Mongoose
│   └── src/
│       ├── config/         # Environment configuration
│       ├── integrations/   # Resend Email & Meta WhatsApp Business Cloud API
│       ├── middleware/     # JWT admin authentication
│       ├── models/         # Enquiry Mongoose schema + graceful in-memory fallback
│       └── routes/         # /api/enquiries & /api/admin
└── .env.example            # Environment variable template
```

---

## 🚀 Quick Start

### 1. Start the Backend
```bash
cd server
cp ../.env.example .env
npm install
npm run dev
```
> Runs on `http://localhost:5000` (uses an in-memory fallback store automatically if `MONGODB_URI` is not configured).

### 2. Start the Frontend
```bash
cd client
npm install
npm run dev
```
> Runs on `http://localhost:5173` — Admin Dashboard at `http://localhost:5173/admin`.

---

## ⚙️ Configuration Before Production

1. Update business details, phone/WhatsApp number, location, services, and project photography in `client/src/config/business.ts`.
2. Configure `MONGODB_URI`, `JWT_SECRET`, `RESEND_API_KEY`, `OWNER_EMAIL`, `WHATSAPP_ACCESS_TOKEN`, and `WHATSAPP_PHONE_NUMBER_ID` in `server/.env`.

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:252725,50:A65F40,100:252725&height=110&section=footer" width="100%" alt="Footer Banner" />
</div>
