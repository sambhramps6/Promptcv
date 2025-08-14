from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.db.models import User, Testimonial
from app.core.security import get_password_hash

def create_default_users():
    db = SessionLocal()
    
    # Check if admin user exists
    admin_user = db.query(User).filter(User.email == "admin@promptcv.in").first()
    if not admin_user:
        admin_user = User(
            email="admin@promptcv.in",
            hashed_password=get_password_hash("Admin@1234"),
            is_admin=True,
            is_premium=True
        )
        db.add(admin_user)
    
    # Check if demo user exists
    demo_user = db.query(User).filter(User.email == "user@promptcv.in").first()
    if not demo_user:
        demo_user = User(
            email="user@promptcv.in",
            hashed_password=get_password_hash("User@1234"),
            is_admin=False,
            is_premium=False
        )
        db.add(demo_user)
    
    db.commit()
    db.close()
    print("Default users created successfully!")
    
    # Create default testimonials after users
    create_default_testimonials()
    print("Default testimonials created successfully!")

def create_default_testimonials():
    db = SessionLocal()
    
    # Check if testimonials already exist
    existing_testimonials = db.query(Testimonial).count()
    if existing_testimonials > 0:
        db.close()
        return
    
    # Get admin user for associating testimonials
    admin_user = db.query(User).filter(User.email == "admin@promptcv.in").first()
    if not admin_user:
        db.close()
        return
    
    # Create featured testimonials
    testimonials = [
        {
            "user_id": admin_user.id,
            "name": "Sarah Chen",
            "job_title": "Software Engineer",
            "company": "Google",
            "rating": 5,
            "review": "PromptCV's AI suggestions were incredible! I got 5 interview calls within 2 weeks and landed my dream job at Google. The templates are so professional!",
            "achievement": "Hired in 2 weeks",
            "is_featured": True,
            "is_approved": True
        },
        {
            "user_id": admin_user.id,
            "name": "Marcus Johnson",
            "job_title": "Product Manager",
            "company": "Meta",
            "rating": 5,
            "review": "The AI optimization feature made my resume stand out. HR managers loved the clean design and keyword optimization. Increased my response rate by 300%!",
            "achievement": "300% more responses",
            "is_featured": True,
            "is_approved": True
        },
        {
            "user_id": admin_user.id,
            "name": "Aisha Patel",
            "job_title": "Data Scientist",
            "company": "Microsoft",
            "rating": 5,
            "review": "As a career changer, I was worried about my resume. PromptCV's AI helped me highlight transferable skills perfectly. Now I'm a Data Scientist at Microsoft!",
            "achievement": "Successful career change",
            "is_featured": True,
            "is_approved": True
        }
    ]
    
    for testimonial_data in testimonials:
        testimonial = Testimonial(**testimonial_data)
        db.add(testimonial)
    
    db.commit()
    db.close()

if __name__ == "__main__":
    create_default_users()
