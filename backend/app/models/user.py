from sqlalchemy import Column, Integer, String, Float
from app.db.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True)
    age = Column(Integer)
    college = Column(String)
    year = Column(String)
    monthly_income = Column(Float)