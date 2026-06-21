from sqlalchemy.orm import Session
from app.models.goal import Goal


def create_goal(db: Session, goal_data):
    goal = Goal(**goal_data.dict())
    db.add(goal)
    db.commit()
    db.refresh(goal)
    return goal


def get_all_goals(db: Session):
    return db.query(Goal).all()


def get_goal_by_id(db: Session, goal_id: int):
    return db.query(Goal).filter(
        Goal.id == goal_id
    ).first()


def update_goal(
    db: Session,
    goal_id: int,
    goal_data
):
    goal = get_goal_by_id(db, goal_id)

    if not goal:
        return None

    for key, value in goal_data.dict().items():
        setattr(goal, key, value)

    db.commit()
    db.refresh(goal)

    return goal


def delete_goal(
    db: Session,
    goal_id: int
):
    goal = get_goal_by_id(db, goal_id)

    if not goal:
        return None

    db.delete(goal)
    db.commit()

    return goal