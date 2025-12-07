const API_URL = "http://127.0.0.1:8000";
let studentsCache = [];

// ---------- STUDENTS ----------
async function loadStudents() {
  const res = await fetch(`${API_URL}/students`);
  studentsCache = await res.json();

  const tbody = document.querySelector('#studentsTable tbody');
  tbody.innerHTML = '';
  studentsCache.forEach(s => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.age}</td>
      <td>${s.student_class}</td>
      <td>${s.roll_number}</td>
      <td>${s.course}</td>
      <td>${s.email}</td>
      <td>
        <button onclick="deleteStudent(${s.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });

  populateStudentDropdown();
}

document.getElementById('studentForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const data = {
    name: f.get('name'),
    age: parseInt(f.get('age')),
    student_class: f.get('student_class'),
    roll_number: f.get('roll_number'),
    course: f.get('course'),
    email: f.get('email')
  };
  try {
    const res = await fetch(`${API_URL}/students`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data)
    });
    if (res.ok) { e.target.reset(); loadStudents(); }
    else { alert(await res.text()); }
  } catch(err) { alert("Network error: " + err); }
});

async function deleteStudent(id) {
  if (!confirm("Delete student?")) return;
  await fetch(`${API_URL}/students/${id}`, { method: 'DELETE' });
  loadStudents();
}

function populateStudentDropdown() {
  const gradeSelect = document.querySelector('#gradeForm select[name="student_id"]');
  const attSelect = document.querySelector('#attendanceForm select[name="student_id"]');
  [gradeSelect, attSelect].forEach(select => {
    select.innerHTML = '<option value="">Select Student</option>';
    studentsCache.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = s.name;
      select.appendChild(opt);
    });
  });
}

// ---------- GRADES ----------
async function loadGrades() {
  const res = await fetch(`${API_URL}/grades`);
  const grades = await res.json();

  const tbody = document.querySelector('#gradesTable tbody');
  tbody.innerHTML = '';
  grades.forEach(g => {
    const student = studentsCache.find(s => s.id === g.student_id);
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${g.id}</td>
      <td>${student ? student.name : g.student_id}</td>
      <td>${g.course}</td>
      <td>${g.marks}</td>
    `;
    tbody.appendChild(row);
  });
}

document.getElementById('gradeForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const data = {
    student_id: parseInt(f.get('student_id')),
    course: f.get('course'),
    marks: parseInt(f.get('marks'))
  };
  try {
    const res = await fetch(`${API_URL}/grades`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data)
    });
    if (res.ok) { e.target.reset(); loadGrades(); }
    else { alert(await res.text()); }
  } catch(err) { alert("Network error: " + err); }
});

// ---------- ATTENDANCE ----------
async function loadAttendance() {
  const res = await fetch(`${API_URL}/attendance`);
  const attendance = await res.json();

  const tbody = document.querySelector('#attendanceTable tbody');
  tbody.innerHTML = '';
  attendance.forEach(a => {
    const student = studentsCache.find(s => s.id === a.student_id);
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${a.id}</td>
      <td>${student ? student.name : a.student_id}</td>
      <td>${a.date}</td>
      <td>${a.status}</td>
    `;
    tbody.appendChild(row);
  });
}

document.getElementById('attendanceForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const data = {
    student_id: parseInt(f.get('student_id')),
    date: f.get('date'),
    status: f.get('status')
  };
  try {
    const res = await fetch(`${API_URL}/attendance`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data)
    });
    if (res.ok) { e.target.reset(); loadAttendance(); }
    else { alert(await res.text()); }
  } catch(err) { alert("Network error: " + err); }
});

// ---------- INITIAL LOAD ----------
window.onload = async () => {
  await loadStudents();
  await loadGrades();
  await loadAttendance();
};
