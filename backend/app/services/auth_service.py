
from sqlalchemy.orm import Session

from app.core.security import (
    create_access_token,
    hash_password,
    verify_password,
)

from app.models.user import User
from app.repositories.user_repository import UserRepository


class AuthService:

    def __init__(self, db: Session):
        self.repository = UserRepository(db)

    def register(self, full_name: str, email: str, password: str):
        full_name = " ".join(full_name.split())
        email = email.strip().lower()

        if len(full_name) < 2:
            raise ValueError("Full name must contain at least 2 characters.")

        existing_user = self.repository.get_by_email(email)

        if existing_user:
            raise ValueError("This email is already registered.")

        user = User(
            full_name=full_name,
            email=email,
            hashed_password=hash_password(password),
            role="customer",
            is_active=True,
            is_verified=False,
        )

        return self.repository.create(user)

    def login(self, email: str, password: str):
        email = email.strip().lower()

        user = self.repository.get_by_email(email)

        if not user:
            return None

        if not verify_password(password, user.hashed_password):
            return None

        if not user.is_active:
            return None

        token = create_access_token(str(user.id))

        return {
            "access_token": token,
            "token_type": "bearer",
            "user": user,
        }

    def get_user(self, user_id: int):
        return self.repository.get_by_id(user_id)
