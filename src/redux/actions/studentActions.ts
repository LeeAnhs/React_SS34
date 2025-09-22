import type { Student } from '../../utils/types';

export const ADD_STUDENT = 'ADD_STUDENT';
export const SET_STUDENTS = 'SET_STUDENTS';

export interface AddStudentAction {
  type: typeof ADD_STUDENT;
  payload: Student;
}

export interface SetStudentsAction {
  type: typeof SET_STUDENTS;
  payload: Student[];
}

export type StudentActionTypes = AddStudentAction | SetStudentsAction;

export const addStudent = (student: Student): AddStudentAction => ({
  type: ADD_STUDENT,
  payload: student,
});

export const setStudents = (students: Student[]): SetStudentsAction => ({
  type: SET_STUDENTS,
  payload: students,
});