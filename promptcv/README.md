# PromptCV

Production-ready, full-stack AI-powered resume builder website.

## Features
- AI-powered resume generation (GPT-4, GPT-3.5-turbo)
- Secure authentication (JWT, HTTP-only cookies)
- Payments via Razorpay (UPI/card)
- PDF export (react-pdf/jsPDF)
- Admin dashboard
- PostgreSQL database

## Tech Stack
- Frontend: React.js 18+ + TypeScript + Tailwind CSS + Vite
- Backend: FastAPI + Python 3.10+ + SQLAlchemy + PostgreSQL
- Authentication: JWT with HTTP-only cookies
- Payments: Razorpay integration
- Deployment: Vercel (frontend), Render.com (backend)

## Project Structure
```
promptcv/
├── frontend/               # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── pages/         # Home, Login, Register, Builder, Dashboard
│   │   ├── components/    # Header, Footer, Forms, UI components
│   │   └── services/      # API calls, auth, payments
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
├── backend/               # FastAPI + Python
│   ├── app/
│   │   ├── api/          # Auth, resumes, payments, templates
│   │   ├── core/         # Config, security, AI utils
│   │   ├── db/           # Models, session, database
│   │   └── main.py
│   └── requirements.txt
└── deploy/               # Deployment configs
```

## Quick Setup

### Prerequisites
- Node.js 18+
- Python 3.10+
- PostgreSQL database

### 1. Environment Setup
Copy environment templates and fill in your credentials:
```bash
# Backend
cp backend/.env.template backend/.env
# Frontend  
cp frontend/.env.template frontend/.env
```

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Environment Variables

#### Backend (.env)
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/promptcv
SECRET_KEY=your-secret-key-here
OPENAI_API_KEY=sk-your-openai-key
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-secret
```

#### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:8000
VITE_RAZORPAY_KEY_ID=your-razorpay-key-id
```

## Default Accounts
- Admin: admin@promptcv.in / Admin@1234
- Demo User: user@promptcv.in / User@1234

## Development
- Frontend: http://localhost:5173 (or next available port)
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Deployment
See `deploy/README.md` for Vercel and Render deployment instructions.

## Testing
```bash
# Backend
cd backend && pytest

# Frontend  
cd frontend && npm test
```

## Project Status
✅ Project structure created  
✅ Dependencies installed  
✅ Configuration files setup  
✅ Basic routing and components  
✅ Authentication system (backend + frontend)
✅ User registration and login
✅ Enhanced UI with Tailwind CSS
✅ Resume builder with form and preview
✅ Pricing page with payment integration setup
✅ Admin dashboard structure
⏳ Complete implementation needed for:
- AI integration (OpenAI API calls)
- Payment processing (Razorpay integration)
- PDF export functionality
- Advanced resume templates
- Database migrations for production
