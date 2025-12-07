from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from . import models, schemas, crud
from .database import engine, Base, get_db

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Student Record System API"}

# ---------- STUDENTS ----------
@app.get("/students", response_model=list[schemas.Student])
def read_students(db: Session = Depends(get_db)):
    return crud.get_students(db)

@app.post("/students", response_model=schemas.Student)
def add_student(student: schemas.StudentCreate, db: Session = Depends(get_db)):
    return crud.create_student(db, student)

@app.delete("/students/{student_id}", response_model=schemas.Student)
def remove_student(student_id: int, db: Session = Depends(get_db)):
    s = crud.delete_student(db, student_id)
    if not s:
        raise HTTPException(status_code=404, detail="Student not found")
    return s

@app.get("/Course" , response_model=list[schemas.Course])
def read_Course(db: Session = Depends(get_db)):
    return crud.get_Course(db)

@app.post("/Course", response_model=schemas.Course)
def add_Course(Course: schemas.CourseCreate, db: Session = Depends(get_db)):
    return crud.create_Course(db, Course)

# ---------- GRADES ----------
@app.get("/grades", response_model=list[schemas.Grade])
def read_grades(db: Session = Depends(get_db)):
    return crud.get_grades(db)

@app.post("/grades", response_model=schemas.Grade)
def add_grade(grade: schemas.GradeCreate, db: Session = Depends(get_db)):
    return crud.create_grade(db, grade)

# ---------- ATTENDANCE ----------
@app.get("/attendance", response_model=list[schemas.Attendance])
def read_attendance(db: Session = Depends(get_db)):
    return crud.get_attendance(db)

@app.post("/attendance", response_model=schemas.Attendance)
def add_attendance(att: schemas.AttendanceCreate, db: Session = Depends(get_db)):
    return crud.create_attendance(db, att)
