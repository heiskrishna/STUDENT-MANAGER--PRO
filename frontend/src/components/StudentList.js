import React, { useEffect, useState } from 'react';
import { getAllStudents, deleteStudent, searchStudents } from '../services/StudentService';
import StudentForm from './StudentForm';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [query, setQuery] = useState('');

  const fetchStudents = () => {
    getAllStudents().then(res => setStudents(res.data)).catch(err => console.error(err));
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleDelete = (id) => {
    if (!window.confirm('Delete this student?')) return;
    deleteStudent(id).then(() => fetchStudents()).catch(err => console.error(err));
  };

  const handleEdit = (s) => setEditingStudent(s);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query) { fetchStudents(); return; }
    searchStudents(query).then(res => setStudents(res.data)).catch(err => console.error(err));
  };

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', marginBottom: '12px'}}>
        <form onSubmit={handleSearch}>
          <input placeholder="Search by name" value={query} onChange={(e)=>setQuery(e.target.value)} />
          <button type="submit">Search</button>
          <button type="button" onClick={() => { setQuery(''); fetchStudents(); }}>Reset</button>
        </form>
        <button onClick={() => setEditingStudent({})}>Add Student</button>
      </div>

      <StudentForm student={editingStudent} onSaved={() => { setEditingStudent(null); fetchStudents(); }} onCancel={() => setEditingStudent(null)} />

      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Year</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.firstName} {s.lastName}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>{s.year}</td>
              <td>
                <button onClick={()=>handleEdit(s)}>Edit</button>
                <button onClick={()=>handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
