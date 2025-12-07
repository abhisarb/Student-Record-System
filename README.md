# Student Record System (SRS) 🎓

A full-stack web application for managing student records, including personal details, grades, attendance, and course enrollments. Built with a **FastAPI** backend and a **React** frontend.

## 🚀 Features

- **Student Management**: Add, view, and delete student records.
- **Academic Tracking**: Record and monitor student grades and course performance.
- **Attendance System**: Track daily attendance (Present/Absent).
- **Course Management**: Manage course offerings and enrollments.
- **Modern UI**: Clean and responsive interface built with React and Tailwind CSS.
- **RESTful API**: Robust backend API with auto-generated documentation.

## 🛠️ Tech Stack

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python)
- **Database**: SQLite (via SQLAlchemy ORM)
- **Validation**: Pydantic models
- **Documentation**: Swagger UI / ReDoc (Auto-generated)

### Frontend
- **Library**: [React.js](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Build Tool**: Create React App (react-scripts)

## 📂 Project Structure

```
srs/
├── backend/              # FastAPI Application
│   ├── main.py           # API Entry Point & Routes
│   ├── models.py         # SQLAlchemy Database Models
│   ├── schemas.py        # Pydantic Data Schemas
│   ├── crud.py           # Database Operations
│   ├── database.py       # DB Connection Config
│   └── students.db       # SQLite Database File
└── srs-frontend/         # React Application
    ├── src/              # Frontend Source Code
    ├── public/           # Static Assets
    ├── package.json      # Dependencies
    └── tailwind.config.js # Tailwind Configuration
```

## ⚡ Getting Started

### Prerequisites
- Python 3.8+
- Node.js & npm

### 1️⃣ Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Mac/Linux:
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install fastapi uvicorn sqlalchemy
   ```

4. Start the server:
   ```bash
   uvicorn main:app --reload
   ```
   *The API will be running at `http://127.0.0.1:8000`*
   *API Docs available at `http://127.0.0.1:8000/docs`*

### 2️⃣ Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd ../srs-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   *The app will open at `http://localhost:3000`*

## 🔌 API Endpoints

- **Students**: `GET /students`, `POST /students`, `DELETE /students/{id}`
- **Grades**: `GET /grades`, `POST /grades`
- **Attendance**: `GET /attendance`, `POST /attendance`
- **Courses**: `GET /Course`, `POST /Course`

## 🤝 Contributing

Contributions are welcome! Please create a pull request for any improvements.

## 📄 License

This project is licensed under the MIT License.
