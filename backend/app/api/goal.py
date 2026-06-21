from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.goal import Goal
from app.schemas.goal import GoalCreate, GoalResponse
from app.services.goal_service import (
    create_goal,
    get_all_goals
)

router = APIRouter(
    prefix="/goals",
    tags=["Goals"]
)


@router.get(
    "/",
    response_model=list[GoalResponse]
)
def read_goals(
    db: Session = Depends(get_db)
):
    return get_all_goals(db)


@router.post(
    "/",
    response_model=GoalResponse
)
def create_new_goal(
    goal: GoalCreate,
    db: Session = Depends(get_db)
):
    return create_goal(db, goal)


@router.get("/{goal_id}")
def get_goal_by_id(
    goal_id: int,
    db: Session = Depends(get_db)
):
    return db.query(Goal).filter(Goal.id == goal_id).first()


@router.put("/{goal_id}")
def update_goal(
    goal_id: int,
    goal: GoalCreate,
    db: Session = Depends(get_db)
):
    db_goal = db.query(Goal).filter(Goal.id == goal_id).first()

    if not db_goal:
        raise HTTPException(
            status_code=404,
            detail="Goal not found"
        )

    db_goal.title = goal.title
    db_goal.target_amount = goal.target_amount

    db.commit()
    db.refresh(db_goal)

    return db_goal


@router.delete("/{goal_id}")
def delete_goal(
    goal_id: int,
    db: Session = Depends(get_db)
):
    db_goal = db.query(Goal).filter(Goal.id == goal_id).first()

    if not db_goal:
        raise HTTPException(
            status_code=404,
            detail="Goal not found"
        )

    db.delete(db_goal)
    db.commit()

    return {
        "message": "Goal deleted successfully"
    }