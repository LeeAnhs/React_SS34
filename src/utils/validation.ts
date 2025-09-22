import type { Student } from './types';

export interface ValidationErrors {
  id?: string;
  name?: string;
  age?: string;
  dateOfBirth?: string;
  placeOfBirth?: string;
  address?: string;
}

export const validateStudent = (student: Student, existingStudents: Student[]): ValidationErrors => {
  const errors: ValidationErrors = {};

  // Validate ID
  if (!student.id || student.id.trim() === '') {
    errors.id = 'Mã sinh viên không được để trống';
  } else if (existingStudents.some(s => s.id === student.id)) {
    errors.id = 'Mã sinh viên đã tồn tại';
  }

  // Validate Name
  if (!student.name || student.name.trim() === '') {
    errors.name = 'Tên sinh viên không được để trống';
  } else if (existingStudents.some(s => s.name.toLowerCase() === student.name.toLowerCase())) {
    errors.name = 'Tên sinh viên đã tồn tại';
  }

  // Validate Age
  if (!student.age || student.age <= 0) {
    errors.age = 'Tuổi không được để trống và phải lớn hơn 0';
  }

  // Validate Date of Birth
  if (!student.dateOfBirth) {
    errors.dateOfBirth = 'Ngày sinh không được để trống';
  } else {
    const birthDate = new Date(student.dateOfBirth);
    const today = new Date();
    if (birthDate > today) {
      errors.dateOfBirth = 'Ngày sinh không được là ngày trong tương lai';
    }
  }

  // Validate Place of Birth
  if (!student.placeOfBirth || student.placeOfBirth.trim() === '') {
    errors.placeOfBirth = 'Nơi sinh không được để trống';
  }

  // Validate Address
  if (!student.address || student.address.trim() === '') {
    errors.address = 'Địa chỉ không được để trống';
  }

  return errors;
};

export const hasValidationErrors = (errors: ValidationErrors): boolean => {
  return Object.keys(errors).length > 0;
};