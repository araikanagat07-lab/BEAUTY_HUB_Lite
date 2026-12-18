import os
from typing import Literal, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pwdlib import PasswordHash
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import Column, Integer, MetaData, String, Table, create_engine, insert, select
from sqlalchemy.exc import IntegrityError

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///beauty_hub.db")
DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1).replace(
    "postgresql://", "postgresql+psycopg://", 1)
engine = create_engine(DATABASE_URL, pool_pre_ping=True)

metadata = MetaData()
users = Table(
    "users", metadata,
    Column("user_id", Integer, primary_key=True),
    Column("full_name", String(100), nullable=False),
    Column("email", String(255), nullable=False, unique=True),
    Column("password_hash", String, nullable=False),
    Column("role", String(10), nullable=False),
)


class UserRepository:
    def __init__(self):
        self._engine = engine
        metadata.create_all(self._engine)

    def add(self, full_name: str, email: str, password_hash: str, role: str) -> dict:
        with self._engine.begin() as conn:
            row = conn.execute(insert(users).values(
                full_name=full_name, email=email, password_hash=password_hash, role=role,
            ).returning(users.c.user_id)).one()
        return {"user_id": row.user_id, "full_name": full_name, "email": email, "role": role}

    def find_by_email(self, email: str) -> Optional[dict]:
        with self._engine.connect() as conn:
            row = conn.execute(select(users).where(users.c.email == email)).mappings().first()
        return dict(row) if row else None


class RegisterInput(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    role: Literal["client", "master"]


class LoginInput(BaseModel):
    email: EmailStr
    password: str


app = FastAPI(title="BEAUTY HUB API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
hasher = PasswordHash.recommended()
repo = UserRepository()


def public(user: dict) -> dict:
    return {key: user[key] for key in ("user_id", "full_name", "email", "role")}


@app.get("/")
def home():
    return {"message": "BEAUTY HUB backend работает!"}


@app.post("/register", status_code=201)
def register(data: RegisterInput):
    try:
        user = repo.add(data.full_name.strip(), data.email.lower(), hasher.hash(data.password), data.role)
    except IntegrityError:
        raise HTTPException(409, "Такой email уже зарегистрирован")
    return {"user": user}


@app.post("/login")
def login(data: LoginInput):
    user = repo.find_by_email(data.email.lower())
    if not user or not hasher.verify(data.password, user["password_hash"]):
        raise HTTPException(401, "Неверная почта или пароль")
    return {"user": public(user)}
