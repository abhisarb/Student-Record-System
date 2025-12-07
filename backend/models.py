from sqlalchemy import Column, Integer, String, Float, ForeignKey, Date
from sqlalchemy.orm import relationship
from .database import Base

class Student(Base):
    __tablename__ = "students"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    age = Column(Integer)
    student_class = Column(String)
    roll_number = Column(String, unique=True, index=True)
    course = Column(String)
    email = Column(String)
    grades = relationship("Grade", back_populates="student")
    attendance = relationship("Attendance", back_populates="student")

class Grade(Base):
    __tablename__ = "grades"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    course = Column(String)
    marks = Column(Float)
    student = relationship("Student", back_populates="grades")

class Attendance(Base):
    __tablename__ = "attendance"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    date = Column(Date)
    status = Column(String)  # "Present" or "Absent"
    student = relationship("Student", back_populates="attendance")

class Course(Base):
    __tablename__ = "Course"
    id = Column(Integer , primary_key=True , index=True)
    
