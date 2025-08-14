from sqlalchemy import create_engine
from app.db.base import Base
from app.db.models import User, Resume, Payment, Template
from app.core.config import settings
from app.core.security import get_password_hash

# Create engine
engine = create_engine(settings.DATABASE_URL)

# Drop all tables and recreate them
print("Dropping all tables...")
Base.metadata.drop_all(bind=engine)

print("Creating all tables with new schema...")
Base.metadata.create_all(bind=engine)

# Create default users
from sqlalchemy.orm import sessionmaker
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
db = SessionLocal()

print("Creating default users...")

# Admin user
admin_user = User(
    email="admin@promptcv.in",
    hashed_password=get_password_hash("Admin@1234"),
    is_admin=True,
    is_premium=True
)
db.add(admin_user)

# Demo user
demo_user = User(
    email="user@promptcv.in",
    hashed_password=get_password_hash("User@1234"),
    is_admin=False,
    is_premium=False
)
db.add(demo_user)

db.commit()
db.close()

print("Database schema updated successfully!")
print("Default users created:")
print("- Admin: admin@promptcv.in / Admin@1234")
print("- User: user@promptcv.in / User@1234")
