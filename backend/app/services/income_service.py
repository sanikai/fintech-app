from sqlalchemy.orm import Session
from app.models.income import Income


def create_income(db: Session, income_data):
    income = Income(**income_data.dict())
    db.add(income)
    db.commit()
    db.refresh(income)
    return income


def get_all_income(db: Session):
    return db.query(Income).all()


def get_income_by_id(db: Session, income_id: int):
    return db.query(Income).filter(
        Income.id == income_id
    ).first()


def update_income(
    db: Session,
    income_id: int,
    income_data
):
    income = get_income_by_id(db, income_id)

    if not income:
        return None

    for key, value in income_data.dict().items():
        setattr(income, key, value)

    db.commit()
    db.refresh(income)

    return income


def delete_income(
    db: Session,
    income_id: int
):
    income = get_income_by_id(db, income_id)

    if not income:
        return None

    db.delete(income)
    db.commit()

    return income