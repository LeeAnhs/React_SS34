import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Student } from '../../utils/types';

interface StudentState {
  students: Student[];
}

const initialState: StudentState = {
  students: [
    { 
      id: 'SV001', 
      name: 'Nguyễn Văn A', 
      age: 20, 
      gender: 'Nam',
      dateOfBirth: '2003-01-15',
      placeOfBirth: 'Hà Nội',
      address: '123 Đường ABC, Quận 1, TP.HCM'
    },
    { 
      id: 'SV002', 
      name: 'Nguyễn Văn B', 
      age: 21, 
      gender: 'Nữ',
      dateOfBirth: '2002-05-20',
      placeOfBirth: 'TP.HCM',
      address: '456 Đường XYZ, Quận 2, TP.HCM'
    },
    { 
      id: 'SV003', 
      name: 'Nguyễn Văn C', 
      age: 19, 
      gender: 'Nam',
      dateOfBirth: '2004-08-10',
      placeOfBirth: 'Đà Nẵng',
      address: '789 Đường DEF, Quận 3, TP.HCM'
    },
  ]
};

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    addStudent: (state, action: PayloadAction<Student>) => {
      state.students.push(action.payload);
    },
    setStudents: (state, action: PayloadAction<Student[]>) => {
      state.students = action.payload;
    },
    deleteStudent: (state, action: PayloadAction<string>) => {
      state.students = state.students.filter(student => student.id !== action.payload);
    },
    updateStudent: (state, action: PayloadAction<Student>) => {
      const index = state.students.findIndex(student => student.id === action.payload.id);
      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },
  },
});

export const { addStudent, setStudents, deleteStudent, updateStudent } = studentSlice.actions;
export default studentSlice.reducer;