from pydantic import BaseModel

class GoalCreate(BaseModel):
    user_id: int
    title: str
    target_amount: float
    current_amount: float


class GoalResponse(BaseModel):
    id: int
    user_id: int
    title: str
    target_amount: float
    current_amount: float

    class Config:
        from_attributes = True