"""
PostgreSQL Database Setup Script for PromptCV

This script helps you set up PostgreSQL for the PromptCV application.
Make sure PostgreSQL is installed and running before executing this script.
"""

import os
import sys
from sqlalchemy import create_engine, text
from sqlalchemy.exc import OperationalError
from app.db.base import Base
from app.db.models import User, Resume, Payment, Template
from app.core.security import get_password_hash

def create_database():
    """Create the PostgreSQL database if it doesn't exist"""
    
    # Database connection details
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = os.getenv("DB_PORT", "5432")
    DB_USER = os.getenv("DB_USER", "postgres")
    DB_PASSWORD = os.getenv("DB_PASSWORD", "password")
    DB_NAME = os.getenv("DB_NAME", "promptcv_db")
    
    # Connect to PostgreSQL server (without specifying database)
    server_url = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/postgres"
    
    try:
        # Connect to PostgreSQL server
        engine = create_engine(server_url)
        
        with engine.connect() as conn:
            # Set autocommit mode
            conn.execute(text("COMMIT"))
            
            # Check if database exists
            result = conn.execute(
                text("SELECT 1 FROM pg_database WHERE datname = :db_name"),
                {"db_name": DB_NAME}
            )
            
            if not result.fetchone():
                # Create database if it doesn't exist
                print(f"Creating database '{DB_NAME}'...")
                conn.execute(text(f"CREATE DATABASE {DB_NAME}"))
                print(f"✅ Database '{DB_NAME}' created successfully!")
            else:
                print(f"✅ Database '{DB_NAME}' already exists!")
                
    except OperationalError as e:
        print(f"❌ Error connecting to PostgreSQL: {e}")
        print("\n🔧 Please check:")
        print("1. PostgreSQL is installed and running")
        print("2. Connection details are correct")
        print("3. User has necessary permissions")
        return False
    
    return True

def setup_tables_and_data():
    """Create tables and insert default data"""
    
    # Database connection details
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = os.getenv("DB_PORT", "5432")
    DB_USER = os.getenv("DB_USER", "postgres")
    DB_PASSWORD = os.getenv("DB_PASSWORD", "password")
    DB_NAME = os.getenv("DB_NAME", "promptcv_db")
    
    # Connect to the application database
    database_url = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
    
    try:
        engine = create_engine(database_url)
        
        # Create all tables
        print("Creating database tables...")
        Base.metadata.create_all(bind=engine)
        print("✅ Database tables created successfully!")
        
        # Create default users
        from sqlalchemy.orm import sessionmaker
        SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
        db = SessionLocal()
        
        try:
            print("Creating default users...")
            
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
            print("✅ Default users created successfully!")
            print("\n👤 Default Accounts:")
            print("   Admin: admin@promptcv.in / Admin@1234")
            print("   User:  user@promptcv.in / User@1234")
            
        finally:
            db.close()
            
    except Exception as e:
        print(f"❌ Error setting up tables: {e}")
        return False
    
    return True

def main():
    print("🐘 PostgreSQL Setup for PromptCV")
    print("=" * 40)
    
    # Check environment variables
    print("\n📋 Configuration:")
    print(f"   Host: {os.getenv('DB_HOST', 'localhost')}")
    print(f"   Port: {os.getenv('DB_PORT', '5432')}")
    print(f"   User: {os.getenv('DB_USER', 'postgres')}")
    print(f"   Database: {os.getenv('DB_NAME', 'promptcv_db')}")
    
    # Step 1: Create database
    print("\n🔨 Step 1: Creating Database")
    if not create_database():
        sys.exit(1)
    
    # Step 2: Setup tables and default data
    print("\n🔨 Step 2: Setting up Tables and Data")
    if not setup_tables_and_data():
        sys.exit(1)
    
    print("\n🎉 PostgreSQL setup completed successfully!")
    print("\n📝 Next steps:")
    print("1. Update your .env file with the correct DATABASE_URL")
    print("2. Start your FastAPI application")
    print("3. Test the login with default accounts")

if __name__ == "__main__":
    main()
