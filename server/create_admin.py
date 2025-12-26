from sqlmodel import Session, select
from server.database import engine, create_db_and_tables
from server.models import User
from server.auth import get_password_hash

def create_admin():
    create_db_and_tables()
    with Session(engine) as session:
        statement = select(User).where(User.email == "admin@example.com")
        user = session.exec(statement).first()
        if not user:
            print("Creating Admin User...")
            user = User(
                email="admin@example.com",
                password_hash=get_password_hash("password123"),
                full_name="System Admin",
                role="admin"
            )
            session.add(user)
            session.commit()
            print("Admin created: admin@example.com / password123")
        else:
            print("Admin already exists.")

if __name__ == "__main__":
    create_admin()
