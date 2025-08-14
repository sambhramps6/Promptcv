#!/usr/bin/env python3
"""
Script to add sample payment data to the database for testing the admin dashboard.
"""

from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.db.models import User, Payment
from datetime import datetime, timedelta

def add_sample_payments():
    db = SessionLocal()
    try:
        # Get existing users
        users = db.query(User).all()
        if not users:
            print("No users found in database. Please register some users first.")
            return
        
        # Check if payments already exist
        existing_payments = db.query(Payment).count()
        if existing_payments > 0:
            print(f"Found {existing_payments} existing payments. Skipping sample data creation.")
            return
        
        # Create sample payments
        sample_payments = [
            {
                "user_id": users[0].id if len(users) > 0 else 1,
                "amount": 99,
                "status": "completed",
                "razorpay_order_id": "order_demo_premium_001",
                "created_at": datetime.utcnow() - timedelta(days=3)
            },
            {
                "user_id": users[1].id if len(users) > 1 else 1,
                "amount": 49,
                "status": "completed", 
                "razorpay_order_id": "order_demo_basic_001",
                "created_at": datetime.utcnow() - timedelta(days=2)
            },
            {
                "user_id": users[0].id if len(users) > 0 else 1,
                "amount": 149,
                "status": "completed",
                "razorpay_order_id": "order_demo_pro_001", 
                "created_at": datetime.utcnow() - timedelta(days=1)
            },
            {
                "user_id": users[2].id if len(users) > 2 else 1,
                "amount": 99,
                "status": "pending",
                "razorpay_order_id": "order_demo_pending_001",
                "created_at": datetime.utcnow()
            }
        ]
        
        for payment_data in sample_payments:
            payment = Payment(**payment_data)
            db.add(payment)
        
        db.commit()
        print(f"Successfully added {len(sample_payments)} sample payments.")
        
        # Show created payments
        payments = db.query(Payment).all()
        print("\nCreated payments:")
        for payment in payments:
            print(f"  Payment ID: {payment.id}, User: {payment.user_id}, Amount: ₹{payment.amount}, Status: {payment.status}")
            
    except Exception as e:
        print(f"Error adding sample payments: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    add_sample_payments()
