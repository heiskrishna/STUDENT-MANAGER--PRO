import React, { useEffect, useState } from 'react';
import { createStudent, updateStudent } from '../services/StudentService';

export default function StudentForm({ student, onSaved, onCancel }) {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', course: '', year: '' });

  useEffect(() => {
    if (student && student.id) {
      setForm({
        firstName: student.firstName || '',
        lastName: student.lastName || '',
        email: student.email || '',
        course: student.course || '',
        year: student.year || ''
      });
    } else if (student && Object.keys(student).length === 0) {
      setForm({ firstName: '', lastName: '', email: '', course: '', year: '' });
    } else {
      setForm({ firstName: '', lastName: '', email: '', course: '', year: '' });
    }
  }, [student]);

  if (!student) return null;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (student.id) {
      updateStudent(student.id, form).then(() => onSaved()).catch(err => alert('Update failed'));
    } else {
      createStudent(form).then(() => onSaved()).catch(err => alert('Create failed'));
    }
  };

  return (
    <div className="form-container">
      <h3>{student.id ? 'Edit Student' : 'Add Student'}</h3>
      <form onSubmit={submit}>
        <input name="firstName" placeholder="First Name" value={form.firstName} onChange={onChange} required />
        <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={onChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={onChange} type="email" />
        <input name="course" placeholder="Course" value={form.course} onChange={onChange} />
        <input name="year" placeholder="Year" value={form.year} onChange={onChange} type="number" />
        <div style={{marginTop:'8px'}}>
          <button type="submit">{student.id ? 'Update' : 'Create'}</button>
          <button type="button" onClick={onCancel} style={{marginLeft:'8px'}}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
