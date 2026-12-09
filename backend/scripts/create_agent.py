
import getpass

from app.core.database import SessionLocal
from app.core.security import hash_password
from app.models import User


def main():
    print("\n=== SupportIQ AI - Create Agent ===\n")

    full_name = input("Agent name: ").strip()
    email = input("Agent email: ").strip().lower()
    password = getpass.getpass("Agent password: ")
    confirm_password = getpass.getpass("Confirm password: ")

    if not full_name or not email:
        print("Name and email are required.")
        return

    if len(password) < 12:
        print("Password must contain at least 12 characters.")
        return

    if password != confirm_password:
        print("Passwords do not match.")
        return

    db = SessionLocal()

    try:
        existing_user = db.query(User).filter(
            User.email == email
        ).first()

        if existing_user:
            print("An account with this email already exists.")
            return

        agent = User(
            full_name=full_name,
            email=email,
            hashed_password=hash_password(password),
            role="agent",
            is_active=True,
            is_verified=True,
        )

        db.add(agent)
        db.commit()

        print("\nAgent account created successfully!")
        print(f"Name: {full_name}")
        print(f"Email: {email}")
        print("Role: agent")

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    main()
