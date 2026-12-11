
import React, { useState } from "react";
import "./App.css";

const students = [
  {
    name: "Rahul Sharma",
    roll: "101",
    dept: "BCA",
    semester: "4th",
    cgpa: 8.5,
    photo: "https://i.pravatar.cc/150?img=12"
  },
  {
    name: "Priya Das",
    roll: "102",
    dept: "BCA",
    semester: "4th",
    cgpa: 9.2,
    photo: "https://i.pravatar.cc/150?img=47"
  },
  {
    name: "Amit Roy",
    roll: "103",
    dept: "BCA",
    semester: "4th",
    cgpa: 7.8,
    photo: "https://i.pravatar.cc/150?img=11"
  }
];

function Header() {
  return <header><h1>Student Information Portal</h1></header>;
}

function StudentCard({ student }) {
  return (
    <div className="card">
      <img src={student.photo} alt={student.name} />
      <h2>{student.name}</h2>
      <p>Roll No: {student.roll}</p>
      <p>Department: {student.dept}</p>
      <p>Semester: {student.semester}</p>
      <p>CGPA: {student.cgpa}</p>
    </div>
  );
}

function StudentList({ students }) {
  return (
    <div className="list">
      {students.map((student) => (
        <StudentCard key={student.roll} student={student} />
      ))}
    </div>
  );
}

function Footer() {
  return <footer>© 2026 Student Portal</footer>;
}

function App() {
  const [sorted, setSorted] = useState(false);

  const sortedStudents = [...students].sort((a, b) =>
    sorted ? a.cgpa - b.cgpa : b.cgpa - a.cgpa
  );

  return (
    <>
      <Header />
      <main>
        <button onClick={() => setSorted(!sorted)}>
          Sort by CGPA {sorted ? "(Ascending)" : "(Descending)"}
        </button>
        <StudentList students={sortedStudents} />
      </main>
      <Footer />
    </>
  );
}

export default App;
