export type UserRole = 'admin' | 'teacher' | 'student';

export interface Batch {
  _id: string;
  name: string;
  program: string; // B.Tech, MCA, MBA, etc.
  year: number;
  semester: number;
  students: string[]; // student IDs
  createdAt: string;
}

export interface Subject {
  _id: string;
  name: string;
  code: string;
  credits: number;
  batchId: string;
}

export interface ClassSchedule {
  _id: string;
  subjectId: string;
  teacherId: string;
  batchId: string;
  dayOfWeek: string; // Monday, Tuesday, etc.
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  room: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  createdAt: string;
  parentEmail?: string; // For students
  batchId?: string; // For students
  subjects?: string[]; // For teachers
  isApproved?: boolean; // For students - admin approval required
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  teacherId: string;
  batchId: string;
  subjectId: string;
  scheduleId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  method: 'manual' | 'face-recognition';
  timestamp: string;
}
