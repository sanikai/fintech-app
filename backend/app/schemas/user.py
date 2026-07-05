from pydantic import BaseModel
from typing import Optional

class UserCreate(BaseModel):
    name: str
    email: str
    age: int
    college: str
    year: Optional[str] = None
    monthly_income: float

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    age: int
    college: str
    year: Optional[str] = None
    monthly_income: float

    model_config = {
        "from_attributes": True
    }

class LoginRequest(BaseModel):
    name: str
    email: str