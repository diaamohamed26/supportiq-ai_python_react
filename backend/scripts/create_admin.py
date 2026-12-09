import getpass

from app.core.database import SessionLocal
from app.core.security import password_hash
from app.models import User


def main():
    full_name = input("Admin full name: ").strip()
    email = input("Admin email: ").strip().lower()
    password = getpass.getpass("Admin password: ")
    confirm = getpass.getpass("Confirm password: ")

    if not full_name or not email or not password:
        print("All fields are required.")
        return

    if password != confirm:
        print("Passwords do not match.")
        return

    if len(password) < 12:
        print("Password must be at least 12 characters.")
        return

    db = SessionLocal()

    try:
        existing = db.query(User).filter(User.email == email).first()

        if existing:
            print("This email already exists. No account was changed.")
            return

        admin = User(
            full_name=full_name,
            email=email,
            hashed_password=password_hash.hash(password),
            role="admin",
            is_active=True,
            is_verified=True,
        )

        db.add(admin)
        db.commit()

        print(f"Admin created successfully: {email}")

    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
