from pydantic import BaseModel
from datetime import date

class IncomeCreate(BaseModel):
    user_id: int
    source: str
    amount: float
    date: date


class IncomeResponse(BaseModel):
    id: int
    user_id: int
    source: str
    amount: float
    date: date

    class Config:
        from_attributes = True