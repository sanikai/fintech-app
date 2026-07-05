from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db.database import Base, engine

# Models
from app.models.user import User
from app.models.expense import Expense
from app.models.income import Income
from app.models.goal import Goal

# Routers
from app.api.user import router as user_router
from app.api.expense import router as expense_router
from app.api.income import router as income_router
from app.api.goal import router as goal_router

# Create tables
print("Registered tables:", list(Base.metadata.tables.keys()))

Base.metadata.create_all(bind=engine)

print("Tables created.")
app = FastAPI(
    title="FinTech Backend API"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(user_router)
app.include_router(expense_router)
app.include_router(income_router)
app.include_router(goal_router)

@app.get("/")
def home():
    return {"message": "FinTech Backend Running"}