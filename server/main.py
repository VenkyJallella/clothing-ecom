from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
from server.database import create_db_and_tables
from server.routers import auth, products, orders

@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield

app = FastAPI(lifespan=lifespan)

# CORS (Allow Vite Frontend)
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Routes
app.include_router(auth.router)
app.include_router(products.router)
app.include_router(orders.router)

# Static Files for Uploaded Images
# Ensure directory exists before mounting
import os
os.makedirs("server/static/uploads", exist_ok=True)
app.mount("/static", StaticFiles(directory="server/static"), name="static")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Clothing Store API"}
