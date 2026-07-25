# LeadDesk Mini — Modern Lead Management System

[![Digital Heroes Task](https://img.shields.io/badge/Digital%20Heroes-Qualification%20Task%20Role%2004-blue.svg)](https://digitalheroesco.com)
[![Stack](https://img.shields.io/badge/Stack-MERN%20%2B%20TypeScript-emerald.svg)]()
[![License](https://img.shields.io/badge/License-ISC-blue.svg)]()

> **LeadDesk Mini** is a full-stack, enterprise-grade Lead Management System where potential clients submit project enquiries and authenticated administrators manage the client pipeline in real time.
> Built as a submission for the **Digital Heroes Internship Qualification Task (Role 04 – Full Stack Development)**.

---

## 🌟 Key Features

### 🏢 Public SaaS Landing Page (`/`)
- **Sticky Glassmorphic Navigation Bar**: Responsive navigation with brand logo, smooth scroll section links, and quick admin portal CTA.
- **High-Converting Hero Section**: Dynamic typography (*"Turn Every Enquiry Into Your Next Customer"*), Framer Motion micro-animations, and trust indicators.
- **Feature Cards**: Clean overview of Lead Collection, Sub-second Dashboard, and Bank-grade Security.
- **Why Choose Us Section**: Pipeline velocity statistics, quality guarantees, and conversion metrics.
- **Lead Enquiry Form (`#lead-form`)**:
  - Full client-side validation using **React Hook Form** + **Zod**.
  - Budget range options (£500–£2,000, £2,000–£5,000, £5,000–£10,000, £10,000+).
  - Minimum 10-character enquiry message validation.
  - Interactive toast feedback upon submission.

### 🔐 Admin Authentication (`/login`)
- **HTTP-Only JWT Cookie Authentication**: Defends against XSS and CSRF attacks by storing signed tokens in secure `HTTPOnly` cookies.
- **Password Security**: Passwords hashed using **bcryptjs** (salt factor 12).
- **Auto Seeding**: Seeds a default administrator (`admin@leaddesk.com` / `AdminPassword123!`) if no user exists.
- **Protected Admin Guard**: Unauthenticated users trying to access `/admin` are automatically redirected to login.

### 📊 Modern CRM Admin Dashboard (`/admin`)
- **Real-time Pipeline Analytics**:
  - Animated Stat Cards: Total Leads, New Leads, Contacted Leads, Closed Deals.
  - Distribution progress bars and recent activity feed.
- **Real-Time Search & Debounce**: Multi-field search by name or email with custom 350ms debounce hook.
- **Status Filter Tabs**: Filter leads instantly by status (`All`, `New`, `Contacted`, `Closed`).
- **Interactive Lead Table**:
  - Columns: Name, Email, Budget, Submitted Date, Status, Actions.
  - Dropdown menu to change status (`New` &rarr; `Contacted` &rarr; `Closed`), updating MongoDB immediately.
  - Full message inspection modal.
  - Pagination controls.
- **Bonus Capabilities**:
  - **CSV Export**: One-click download of all lead records in CSV format.
  - **Logout Modal**: Confirmation modal before invalidating session cookies.
  - **Dark Mode Toggle**: Persistent ThemeContext supporting dark/light mode across the application.
  - **Mandatory Footer**: Persistent footer across all pages displaying *"Built for Digital Heroes Training Task"* linked to [https://digitalheroesco.com](https://digitalheroesco.com).

---

## 🛠️ Tech Stack

### Frontend (`client/`)
- **Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, PostCSS, Custom Glassmorphism
- **Routing**: React Router DOM (v6)
- **Forms & Validation**: React Hook Form, Zod Resolver
- **HTTP Client**: Axios (with `withCredentials: true`)
- **Animations & Icons**: Framer Motion, Lucide React Icons

### Backend (`server/`)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database & ODM**: MongoDB Atlas, Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT), Cookie-Parser, BcryptJS
- **Validation**: Express-Validator
- **Security & CORS**: CORS middleware configured with credential support

---

## 📁 Project Architecture & Directory Structure

```
LeadDesk-Mini/
├── README.md
├── .env.example
├── server/
│   ├── package.json
│   ├── server.js
│   ├── .env.example
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   └── Lead.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── validators/
│   │   ├── authValidator.js
│   │   └── leadValidator.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── leadController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── leadRoutes.js
│   └── utils/
│       └── seedAdmin.js
└── client/
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── index.css
        ├── main.tsx
        ├── App.tsx
        ├── types/
        │   └── index.ts
        ├── utils/
        │   └── axios.ts
        ├── services/
        │   ├── authService.ts
        │   └── leadService.ts
        ├── contexts/
        │   ├── AuthContext.tsx
        │   └── ThemeContext.tsx
        ├── hooks/
        │   ├── useAuth.ts
        │   ├── useDebounce.ts
        │   └── useLeads.ts
        ├── components/
        │   ├── common/
        │   │   ├── Navbar.tsx
        │   │   ├── Footer.tsx
        │   │   ├── ProtectedRoute.tsx
        │   │   ├── LoadingSkeleton.tsx
        │   │   └── Toast.tsx
        │   ├── landing/
        │   │   ├── HeroSection.tsx
        │   │   ├── FeaturesSection.tsx
        │   │   ├── WhyUsSection.tsx
        │   │   └── LeadFormSection.tsx
        │   └── admin/
        │       ├── StatCard.tsx
        │       ├── LeadTable.tsx
        │       ├── AnalyticsOverview.tsx
        │       └── LogoutModal.tsx
        └── pages/
            ├── LandingPage.tsx
            ├── LoginPage.tsx
            ├── AdminDashboardPage.tsx
            └── NotFoundPage.tsx
```

---

## 🗄️ Database Schemas

### `User` Schema (Admin)
```typescript
{
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['admin'], default: 'admin' },
  timestamps: true
}
```

### `Lead` Schema
```typescript
{
  name: { type: String, required: true, minlength: 2 },
  email: { type: String, required: true, lowercase: true },
  budget: { 
    type: String, 
    enum: ['£500–£2,000', '£2,000–£5,000', '£5,000–£10,000', '£10,000+'], 
    required: true 
  },
  message: { type: String, required: true, minlength: 10 },
  status: { 
    type: String, 
    enum: ['New', 'Contacted', 'Closed'], 
    default: 'New' 
  },
  timestamps: true
}
```

---

## 📡 API Endpoints Summary

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/leads` | Public | Submit a new lead enquiry |
| `POST` | `/api/auth/login` | Public | Admin login & set HTTP-Only JWT cookie |
| `POST` | `/api/auth/logout` | Private | Admin logout & clear token cookie |
| `GET` | `/api/auth/me` | Private | Check current admin session state |
| `GET` | `/api/leads` | Private | Fetch leads list (with search, filter, pagination) |
| `GET` | `/api/leads/search` | Private | Search leads by name or email |
| `GET` | `/api/leads/stats` | Private | Fetch dashboard analytics & stats |
| `GET` | `/api/leads/export` | Private | Download all leads as a CSV file |
| `PATCH` | `/api/leads/:id` | Private | Update lead status (`New`, `Contacted`, `Closed`) |

---

## ⚙️ Installation & Setup Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **yarn**
- **MongoDB Atlas** database URI (or local MongoDB instance)

### 1. Clone & Setup Backend
```bash
cd server
npm install
```

Create a `.env` file inside `server/` (refer to `server/.env.example`):
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/leaddesk_mini?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_minimum_32_characters_long
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@leaddesk.com
ADMIN_PASSWORD=AdminPassword123!
```

Start backend development server:
```bash
npm run dev
```

### 2. Setup Frontend Client
```bash
cd ../client
npm install
```

Start Vite frontend development server:
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 🚀 Deployment Guide

### Backend Deployment (Render)
1. Push project to GitHub repository.
2. Log into **Render** and create a **Web Service**.
3. Set root directory to `server`.
4. Set Build Command: `npm install`
5. Set Start Command: `npm start`
6. Configure environment variables (`MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`, `CLIENT_URL=https://your-vercel-app.vercel.app`).

### Frontend Deployment (Netlify)
1. Log into **Netlify** (netifly.com) and click **Add new site** &rarr; **Import an existing project**.
2. Select **GitHub** and authorize your `Prasadbhat-18/leaddesk` repository.
3. Configure build settings:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`
4. Add Environment Variable:
   - `VITE_API_URL`: `https://your-render-backend.onrender.com/api` (your deployed Express backend API URL).
5. Click **Deploy Site**. Netlify will use the included `netlify.toml` and `_redirects` rules to support client-side routing on `/admin` and `/login`.

### Frontend Deployment (Vercel)
1. Log into **Vercel** and import the repository.
2. Select `client` directory as root directory.
3. Build Settings: Framework Preset: `Vite`.
4. Environment variables: `VITE_API_URL=https://your-render-api.onrender.com/api`.
5. Deploy.

---

## 🤖 AI Usage Statement

"I used AI tools to assist with brainstorming, debugging, architecture planning, code review, and documentation. The final implementation, design decisions, testing, and integration were completed and verified by me."

---

*Built with precision for the Digital Heroes Training Task.*
