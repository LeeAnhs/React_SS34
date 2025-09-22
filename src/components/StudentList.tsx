import React from 'react';
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import type { Student } from '../utils/types';

interface StudentListProps {
  students: Student[];
  onDelete: (studentId: string) => void;
  onEdit: (student: Student) => void;
}

const StudentList: React.FC<StudentListProps> = ({ students, onDelete, onEdit }) => {
  const handleDeleteClick = (studentId: string) => {
    const confirmed = window.confirm('Bạn có chắc chắn muốn xóa không?');
    if (confirmed) {
      onDelete(studentId);
    }
  };

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <Table>
        <TableHead>
          <TableRow style={{ backgroundColor: '#f5f5f5' }}>
            <TableCell style={{ fontWeight: 'bold' }}>#</TableCell>
            <TableCell style={{ fontWeight: 'bold' }}>Mã sinh viên</TableCell>
            <TableCell style={{ fontWeight: 'bold' }}>Tên sinh viên</TableCell>
            <TableCell style={{ fontWeight: 'bold' }}>Tuổi</TableCell>
            <TableCell style={{ fontWeight: 'bold' }}>Giới tính</TableCell>
            <TableCell style={{ fontWeight: 'bold' }}>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map((s, i) => (
            <TableRow key={s.id}>
              <TableCell>{i + 1}</TableCell>
              <TableCell>{s.id}</TableCell>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.age}</TableCell>
              <TableCell>{s.gender}</TableCell>
              <TableCell>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Button 
                    variant="contained" 
                    size="small" 
                    style={{ backgroundColor: '#dc3545', color: 'white' }}
                  >
                    XEM
                  </Button>
                  <Button 
                    variant="contained" 
                    size="small" 
                    style={{ backgroundColor: '#fd7e14', color: 'white' }}
                    onClick={() => onEdit(s)}
                  >
                    SỬA
                  </Button>
                  <Button 
                    variant="contained" 
                    size="small" 
                    style={{ backgroundColor: '#198754', color: 'white' }}
                    onClick={() => handleDeleteClick(s.id)}
                  >
                    XÓA
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default StudentList;
