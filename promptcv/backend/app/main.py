from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth, resumes, payments, templates, ai_optimization, cover_letter, template_builder, testimonials
from app.db.base import Base
from app.db.session import engine
from app.core.maintenance_middleware import maintenance_middleware

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="PromptCV API", description="AI-powered resume builder API with advanced features")

# Add maintenance middleware first (before CORS)
app.middleware("http")(maintenance_middleware)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Existing routers
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(resumes.router, prefix="/api/resumes", tags=["resumes"])
app.include_router(payments.router, prefix="/api/payments", tags=["payments"])
app.include_router(templates.router, prefix="/api/templates", tags=["templates"])

# New AI-powered feature routers
app.include_router(ai_optimization.router, prefix="/api/ai", tags=["AI Optimization"])
app.include_router(cover_letter.router, prefix="/api/ai", tags=["AI Cover Letter"])
app.include_router(template_builder.router, prefix="/api/ai", tags=["Advanced Template Builder"])
app.include_router(testimonials.router, prefix="/api/testimonials", tags=["testimonials"])

@app.get("/")
def read_root():
    return {"message": "PromptCV API is running"}

@app.on_event("startup")
async def startup_event():
    # Initialize default users
    try:
        from init_db import create_default_users
        create_default_users()
    except Exception as e:
        print(f"Error initializing database: {e}")
