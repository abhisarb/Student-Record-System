# create_db.py
from backend.database import Base, engine
from backend import models

Base.metadata.create_all(bind=engine)
print("Database created!")
