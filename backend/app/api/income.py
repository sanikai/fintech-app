from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.income import Income
from app.schemas.income import IncomeCreate, IncomeResponse
from app.services.income_service import (
    create_income,
    get_all_income
)

router = APIRouter(
    prefix="/income",
    tags=["Income"]
)


@router.get("/", response_model=list[IncomeResponse])
def read_income(db: Session = Depends(get_db)):
    return get_all_income(db)


@router.post("/", response_model=IncomeResponse)
def create_new_income(
    income: IncomeCreate,
    db: Session = Depends(get_db)
):
    return create_income(db, income)


# @router.get("/{income_id}")
# def get_income_by_id(income_id: int, db: Session = Depends(get_db)):
#     return db.query(Income).filter(Income.id == income_id).first()

@router.get("/{user_id}")
def get_income(user_id: int, db: Session = Depends(get_db)):
    return db.query(Income).filter(
        Income.user_id == user_id
    ).all() 


@router.put("/{income_id}")
def update_income(
    income_id: int,
    income: IncomeCreate,
    db: Session = Depends(get_db)
):
    db_income = db.query(Income).filter(Income.id == income_id).first()

    if not db_income:
        raise HTTPException(status_code=404, detail="Income not found")

    db_income.user_id = income.user_id
    db_income.source = income.source
    db_income.amount = income.amount
    db_income.date = income.date

    db.commit()
    db.refresh(db_income)

    return db_income


@router.delete("/{income_id}")
def delete_income(income_id: int, db: Session = Depends(get_db)):
    income = db.query(Income).filter(Income.id == income_id).first()

    if not income:
        raise HTTPException(status_code=404, detail="Income not found")

    db.delete(income)
    db.commit()

    return {"message": "Income deleted successfully"}