from pydantic import BaseModel

class ExpenseCreate(BaseModel):
    title: str
    amount: float

class ExpenseResponse(BaseModel):
    id: int
    title: str
    amount: float

    model_config = {
        "from_attributes": True
    }