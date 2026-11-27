#  Professional Portfolio - Wallace Wambulwa
## Project Overview
This portfolio serves as a comprehensive platform demonstrating:
-  **Modern UI/UX** with smooth animations and transitions
- **High Performance** optimized loading and rendering
-  **Enterprise Security** with JWT authentication and XSS protection
-  **Fully Responsive** design across all devices
- **Full-Stack Architecture** with React frontend and Node.js backend

---

##  Key Features

### Frontend (React + TypeScript)
- ⚡ Built with **Vite** for lightning-fast development
-  **Framer Motion** animations for smooth UX
-  **Tailwind CSS** for modern styling
-  Dark/Light mode toggle with persistent state
-  Mobile-first responsive design
-  Protected admin dashboard
-  Real-time contact management interface

### Backend (Node.js + Express)
-  **JWT Authentication** with session management
-  **Enterprise Security**: XSS protection, rate limiting, CORS
-  Email notifications via Nodemailer
-  **MySQL Database** with connection pooling
-  **Express-validator** for input validation
-  **Rate Limiting** on all endpoints
-  Comprehensive API documentation

---

##  Tech Stack

### Frontend
```
React 18+ | TypeScript | Vite | Tailwind CSS
Framer Motion | React Router | Zod | Axios
```

### Backend
```
Node.js 18+ | Express.js | MySQL 8.0
JWT | Bcrypt | Express-validator
Helmet | Nodemailer | XSS Protection
```

### DevOps & Tools
```
Git | PM2 | Nginx | Docker
Let's Encrypt SSL | Environment Management
```

---

##  Project Structure

```
PERSONAL_PORTIFOLIO/
├── portfolio/                    # Frontend (React + TypeScript)
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── admin/          # Admin dashboard components
│   │   │   ├── layout/         # Layout components
│   │   │   ├── sections/       # Page sections (Hero, About, Projects, etc.)
│   │   │   └── ui/             # Base UI components
│   │   ├── contexts/           # React contexts (Auth, Theme)
│   │   ├── hooks/              # Custom React hooks
│   │   ├── pages/              # Page components
│   │   ├── utils/              # Utility functions & API config
│   │   ├── types/              # TypeScript definitions
│   │   └── styles/             # Global styles
│   ├── public/                 # Static assets
│   └── docs/                   # Frontend documentation
│
├── backend/                     # Backend API (Node.js + Express)
│   ├── config/                 # Configuration files
│   ├── controllers/            # Route controllers
│   ├── database/               # Database schemas
│   ├── middleware/             # Express middleware
│   ├── models/                 # Data models
│   ├── routes/                 # API routes
│   ├── services/               # Business logic services
│   └── docs/                   # Backend documentation
│
├── docs/                        # Project-wide documentation
│   ├── SETUP_CHECKLIST.md
│   ├── ADMIN_SIDEBAR_VISUAL_GUIDE.md
│   └── CONTACT_MANAGEMENT_GUIDE.md
│
├── PRODUCTION_DEPLOYMENT_GUIDE.md   # Deployment instructions
├── SECURITY_AUDIT_REPORT.md         # Security assessment
└── README.md                         # This file
```