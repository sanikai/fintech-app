from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.goal import Goal
from app.schemas.goal import GoalCreate, GoalResponse
from app.services.goal_service import get_all_goals

router = APIRouter(
    prefix="/goals",
    tags=["Goals"]
)


# @router.get(
#     "/",
#     response_model=list[GoalResponse]
# )
# def read_goals(
#     db: Session = Depends(get_db)
# ):
#     return get_all_goals(db)
@router.get(
    "/{user_id}",
    response_model=list[GoalResponse]
)
def get_goals_by_user(
    user_id: int,
    db: Session = Depends(get_db)
):
    return db.query(Goal).filter(
        Goal.user_id == user_id
    ).all()

@router.post(
    "/",
    response_model=GoalResponse
)
def create_goal(
    goal: GoalCreate,
    db: Session = Depends(get_db)
):
    new_goal = Goal(
        user_id=goal.user_id,
        goal_name=goal.goal_name,
        target_amount=goal.target_amount,
        current_amount=goal.current_amount,
        target_date=goal.target_date
    )

    db.add(new_goal)
    db.commit()
    db.refresh(new_goal)

    return new_goal


@router.get(
    "/{goal_id}",
    response_model=GoalResponse
)
def get_goal_by_id(
    goal_id: int,
    db: Session = Depends(get_db)
):
    db_goal = db.query(Goal).filter(
        Goal.id == goal_id
    ).first()

    if not db_goal:
        raise HTTPException(
            status_code=404,
            detail="Goal not found"
        )

    return db_goal


@router.put(
    "/{goal_id}",
    response_model=GoalResponse
)
def update_goal(
    goal_id: int,
    goal: GoalCreate,
    db: Session = Depends(get_db)
):
    db_goal = db.query(Goal).filter(
        Goal.id == goal_id
    ).first()

    if not db_goal:
        raise HTTPException(
            status_code=404,
            detail="Goal not found"
        )

    db_goal.user_id = goal.user_id
    db_goal.goal_name = goal.goal_name
    db_goal.target_amount = goal.target_amount
    db_goal.current_amount = goal.current_amount
    db_goal.target_date = goal.target_date

    db.commit()
    db.refresh(db_goal)

    return db_goal


@router.delete("/{goal_id}")
def delete_goal(
    goal_id: int,
    db: Session = Depends(get_db)
):
    db_goal = db.query(Goal).filter(
        Goal.id == goal_id
    ).first()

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