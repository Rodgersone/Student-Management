import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', course: '' });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/students')
      .then(res => res.json())
      .then(data => setStudents(data))
      .catch(err => console.error('Failed to fetch students:', err));
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      try {
        const res = await fetch(`http://localhost:5000/students/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const updated = await res.json();
        setStudents(prev => prev.map(s => (s._id === editingId ? updated : s)));
        setEditingId(null);
        setFormData({ name: '', email: '', course: '' });
      } catch (err) {
        console.error('Update failed:', err);
      }
    } else {
      try {
        const res = await fetch('http://localhost:5000/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const newStudent = await res.json();
        setStudents(prev => [...prev, newStudent]);
        setFormData({ name: '', email: '', course: '' });
      } catch (err) {
        console.error('Failed to add student:', err);
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/students/${id}`, { method: 'DELETE' });
      setStudents(prev => prev.filter(student => student._id !== id));
    } catch (err) {
      console.error('Failed to delete student:', err);
    }
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setFormData({
      name: student.name,
      email: student.email,
      course: student.course
    });
  };

  return (
    <div className="container">
      <nav className="navbar">
        <h3> Student Manager</h3>
      </nav>

      {/* <h1>Student Management System</h1> */}
      {/* <p>Welcome Rodgers  Let's manage your students!</p> */}

      <h2>{editingId ? 'Edit Student' : 'Add New Student'}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="course" placeholder="Course" value={formData.course} onChange={handleChange} required />
        <button type="submit">{editingId ? 'Save Changes' : 'Add Student'}</button>
        {editingId && (
          <button type="button" className="cancel" onClick={() => {
            setEditingId(null);
            setFormData({ name: '', email: '', course: '' });
          }}>
            Cancel
          </button>
        )}
      </form>

      <h2>All Students</h2>
      <input
        type="text"
        placeholder="Search by name or course"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      {students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.course.toLowerCase().includes(searchTerm.toLowerCase())
      ).length === 0 ? (
        <p>No students found.</p>
      ) : (
        <ul className="student-list">
          {students
            .filter(student =>
              student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              student.course.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map(student => (
              <li key={student._id}>
                <div className="student-info">
                  <strong>{student.name}</strong> — {student.email} — {student.course}
                </div>
                <div className="student-actions">
                  <button onClick={() => handleEdit(student)}>Edit</button>
                  <button onClick={() => handleDelete(student._id)} style={{ backgroundColor: '#ef4444', color: '#fff' }}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}

export default App;
