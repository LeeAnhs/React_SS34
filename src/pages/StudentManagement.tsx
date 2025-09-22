import React, { useState } from 'react';
import type { Student } from '../utils/types';
import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';
import Toolbar from '../components/Toolbar';
import { useSelector, useDispatch } from 'react-redux';
import { addStudent, setStudents, deleteStudent, updateStudent } from '../redux/reducers/studentreducer';
import type { RootState } from '../redux/store';

const StudentManagement = () => {
  const dispatch = useDispatch();
  const students = useSelector((state: RootState) => state.student.students);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Load initial data
  React.useEffect(() => {
    setAllStudents(students);
    setFilteredStudents(students);
  }, [students]);

  const handleAddStudent = (student: Student) => {
    dispatch(addStudent(student));
    const newStudents = [...allStudents, student];
    setAllStudents(newStudents);
    if (!isSearching) {
      setFilteredStudents(newStudents);
    }
  };

  const handleDeleteStudent = (studentId: string) => {
    dispatch(deleteStudent(studentId));
    const newStudents = allStudents.filter(s => s.id !== studentId);
    setAllStudents(newStudents);
    setFilteredStudents(filteredStudents.filter(s => s.id !== studentId));
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setIsEditing(true);
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    dispatch(updateStudent(updatedStudent));
    const newAllStudents = allStudents.map(s => 
      s.id === updatedStudent.id ? updatedStudent : s
    );
    const newFilteredStudents = filteredStudents.map(s => 
      s.id === updatedStudent.id ? updatedStudent : s
    );
    setAllStudents(newAllStudents);
    setFilteredStudents(newFilteredStudents);
    setIsEditing(false);
    setEditingStudent(null);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingStudent(null);
  };

  const handleSearch = (keyword: string) => {
    if (keyword.trim() === '') {
      setFilteredStudents(allStudents);
      setIsSearching(false);
      return;
    }
    
    const filtered = allStudents.filter((s) => 
      s.name.toLowerCase().includes(keyword.toLowerCase())
    );
    setFilteredStudents(filtered);
    setIsSearching(true);
  };

  const handleSort = () => {
    const sorted = [...filteredStudents].sort((a, b) => 
      a.name.localeCompare(b.name, 'vi', { sensitivity: 'base' })
    );
    setFilteredStudents(sorted);
  };

  return (
    <div style={{ display: 'flex', gap: '24px', padding: '24px' }}>
      <div style={{ flex: 1 }}>
        <Toolbar onSearch={handleSearch} onSort={handleSort} />
        {filteredStudents.length === 0 && isSearching ? (
          <div style={{ 
            backgroundColor: 'white', 
            padding: '40px', 
            borderRadius: '8px', 
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <p style={{ fontSize: '16px', color: '#666' }}>
              Không có sinh viên nào được tìm thấy
            </p>
          </div>
        ) : (
          <StudentList 
            students={filteredStudents} 
            onDelete={handleDeleteStudent}
            onEdit={handleEditStudent}
          />
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <StudentForm 
          onSubmit={handleAddStudent} 
          onUpdate={handleUpdateStudent}
          existingStudents={students}
          editingStudent={editingStudent}
          isEditing={isEditing}
        />
        {isEditing && (
          <button 
            onClick={handleCancelEdit}
            style={{
              padding: '8px 16px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Hủy chỉnh sửa
          </button>
        )}
      </div>
    </div>
  );
};

export default StudentManagement;
