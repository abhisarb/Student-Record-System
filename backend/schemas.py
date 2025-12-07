from pydantic import BaseModel
from typing import List, Optional
from datetime import date

class StudentBase(BaseModel):
    name: str
    age: int
    student_class: str
    roll_number: str
    course: str
    email: str

class StudentCreate(StudentBase):
    pass

class Student(StudentBase):
    id: int
    grades: List['Grade'] = []
    attendance: List['Attendance'] = []
    class Config:
        orm_mode = True

class GradeBase(BaseModel):
    course: str
    marks: float

class GradeCreate(GradeBase):
    student_id: int

class Grade(GradeBase):
    id: int
    student_id: int
    course: str
    marks: float
    class Config:
        orm_mode = True

class AttendanceBase(BaseModel):
    date: date
    status: str

class AttendanceCreate(AttendanceBase):
    student_id: int

class Attendance(AttendanceBase):
    id: int
    student_id: int
    date: date
    status: str
    class Config:
        orm_mode = True


class CourseBase(BaseModel):
    name: str
    rollnumber: str


class CourseCreate(CourseBase):
    pass

class Course(CourseBase):
    student_id: int




Student.update_forward_refs()