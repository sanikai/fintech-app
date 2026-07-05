from pydantic import BaseModel
from datetime import date


class GoalCreate(BaseModel):

    user_id: int

    goal_name: str

    target_amount: float

    current_amount: float

    target_date: date


class GoalResponse(BaseModel):

    id: int

    user_id: int

    goal_name: str

    target_amount: float

    current_amount: float

    target_date: date

    class Config:
        from_attributes = True