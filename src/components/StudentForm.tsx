import {
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from '@mui/material';

import React from 'react';
import type { Student } from '../utils/types';
import { validateStudent, hasValidationErrors, type ValidationErrors } from '../utils/validation';

interface StudentFormProps {
  onSubmit: (student: Student) => void;
  onUpdate?: (student: Student) => void;
  existingStudents: Student[];
  editingStudent?: Student | null;
  isEditing?: boolean;
}

type InputChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

const StudentForm: React.FC<StudentFormProps> = ({ 
  onSubmit, 
  onUpdate, 
  existingStudents, 
  editingStudent, 
  isEditing = false 
}) => {
  const [form, setForm] = React.useState<Student>({
    id: '',
    name: '',
    age: 0,
    gender: 'Nam',
    dateOfBirth: '',
    placeOfBirth: '',
    address: '',
  });

  const [errors, setErrors] = React.useState<ValidationErrors>({});
  const idInputRef = React.useRef<HTMLInputElement>(null);

  // Load data when editing
  React.useEffect(() => {
    if (isEditing && editingStudent) {
      setForm(editingStudent);
      setErrors({});
    } else if (!isEditing) {
      // Reset form when not editing
      setForm({
        id: '',
        name: '',
        age: 0,
        gender: 'Nam',
        dateOfBirth: '',
        placeOfBirth: '',
        address: '',
      });
      setErrors({});
    }
  }, [editingStudent, isEditing]);

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    
    if (name === 'age') {
      setForm({ ...form, [name]: Number(value) });
    } else {
      setForm({ ...form, [name]: value });
    }

    // Clear error for this field when user starts typing
    if (errors[name as keyof ValidationErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = () => {
    // Filter existing students for validation (exclude current student when editing)
    const studentsForValidation = isEditing 
      ? existingStudents.filter(s => s.id !== editingStudent?.id)
      : existingStudents;
    
    // Validate form
    const validationErrors = validateStudent(form, studentsForValidation);
    
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    // If validation passes
    if (isEditing && onUpdate) {
      onUpdate(form);
    } else {
      onSubmit(form);
    }
    
    // Reset form only if not editing
    if (!isEditing) {
      setForm({
        id: '',
        name: '',
        age: 0,
        gender: 'Nam',
        dateOfBirth: '',
        placeOfBirth: '',
        address: '',
      });
    }
    
    // Clear errors
    setErrors({});
    
    // Focus on first input
    setTimeout(() => {
      idInputRef.current?.focus();
    }, 100);
  };

  return (
    <div style={{ 
      width: '400px', 
      padding: '16px', 
      border: '1px solid #ddd', 
      borderRadius: '12px', 
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      backgroundColor: 'white'
    }}>
      <h2 style={{ fontWeight: '600', marginBottom: '16px', fontSize: '18px' }}>
        {isEditing ? 'Chỉnh Sửa Sinh Viên' : 'Thông Tin Sinh Viên'}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <TextField
          inputRef={idInputRef}
          label="Mã sinh viên"
          name="id"
          value={form.id}
          onChange={handleChange}
          fullWidth
          error={!!errors.id}
          helperText={errors.id}
        />
        <TextField
          label="Tên sinh viên"
          name="name"
          value={form.name}
          onChange={handleChange}
          fullWidth
          error={!!errors.name}
          helperText={errors.name}
        />
        <TextField
          label="Tuổi"
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          fullWidth
          error={!!errors.age}
          helperText={errors.age}
        />
        <Select name="gender" value={form.gender} onChange={handleChange} fullWidth>
          <MenuItem value="Nam">Nam</MenuItem>
          <MenuItem value="Nữ">Nữ</MenuItem>
        </Select>
        <TextField
          type="date"
          label="Ngày sinh"
          name="dateOfBirth"
          value={form.dateOfBirth}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          fullWidth
          error={!!errors.dateOfBirth}
          helperText={errors.dateOfBirth}
        />
        <TextField
          label="Nơi sinh"
          name="placeOfBirth"
          value={form.placeOfBirth}
          onChange={handleChange}
          fullWidth
          error={!!errors.placeOfBirth}
          helperText={errors.placeOfBirth}
        />
        <TextField
          label="Địa chỉ"
          name="address"
          value={form.address}
          onChange={handleChange}
          fullWidth
          error={!!errors.address}
          helperText={errors.address}
        />
        <Button 
          variant="contained" 
          onClick={handleSubmit}
          style={{ backgroundColor: '#1976d2', color: 'white' }}
        >
          {isEditing ? 'CẬP NHẬT' : 'SUBMIT'}
        </Button>
      </div>
    </div>
  );
};

export default StudentForm;
