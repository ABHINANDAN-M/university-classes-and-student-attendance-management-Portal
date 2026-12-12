// import React, { useState, useEffect } from 'react';
// import { User, AttendanceRecord, ClassSchedule, Batch, Subject } from '../../types/User';
// import { CheckCircle, XCircle, Clock, Mail, Save } from 'lucide-react';

// interface AttendanceManagerProps {
//   teacher: User;
//   students: User[];
//   schedules: ClassSchedule[];
//   batches: Batch[];
//   subjects: Subject[];
// }

// export const AttendanceManager: React.FC<AttendanceManagerProps> = ({
//   teacher,
//   students,
//   schedules,
//   batches,
//   subjects,
// }) => {
//   const [attendance, setAttendance] = useState<{ [studentId: string]: 'present' | 'absent' | 'late' }>({});
//   const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
//   const [selectedSchedule, setSelectedSchedule] = useState('');
//   const [isSaving, setIsSaving] = useState(false);
//   const [notifications, setNotifications] = useState<string[]>([]);

//   useEffect(() => {
//     const initialAttendance: { [studentId: string]: 'present' | 'absent' | 'late' } = {};
//     students.forEach((student) => {
//       initialAttendance[student.id] = 'present';
//     });
//     setAttendance(initialAttendance);
//   }, [students]);

//   const getSchedulesForDate = (date: string) => {
//     const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
//     return schedules.filter((schedule) => schedule.dayOfWeek === dayOfWeek);
//   };

//   const getStudentsForSchedule = (scheduleId: string) => {
//     const schedule = schedules.find((s) => s._id === scheduleId);
//     if (!schedule) return [];

//     const approvedStudents = JSON.parse(localStorage.getItem('approvedStudents') || '[]');
//     const registeredStudents = students.filter((student) => student.batchId === schedule.batchId);

//     if (registeredStudents.length === 0) {
//       const batchApprovedStudents = approvedStudents.filter((s: any) => s.batchId === schedule.batchId);
//       return batchApprovedStudents.map((s: any) => ({
//         id: s.id,
//         name: s.name,
//         email: s.email,
//         batchId: s.batchId,
//         rollNumber: s.rollNumber,
//         role: 'student' as const,
//         createdAt: s.createdAt,
//         parentEmail: s.parentEmail,
//       }));
//     }

//     return registeredStudents;
//   };

//   const handleAttendanceChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
//     setAttendance((prev) => ({ ...prev, [studentId]: status }));
//   };

//   const sendEmailNotification = (student: User, status: 'present' | 'absent' | 'late') => {
//     const message = `Email sent to ${student.email} and ${student.parentEmail} - Student ${student.name} marked as ${status} on ${selectedDate}`;
//     setNotifications((prev) => [...prev, message]);

//     setTimeout(() => {
//       setNotifications((prev) => prev.filter((msg) => msg !== message));
//     }, 5000);
//   };

//   const handleSaveAttendance = async () => {
//     if (!selectedSchedule) {
//       alert('Please select a class schedule');
//       return;
//     }

//     setIsSaving(true);

//     const attendanceRecords: AttendanceRecord[] = [];
//     const existingRecords = JSON.parse(localStorage.getItem('attendanceRecords') || '[]');
//     const schedule = schedules.find((s) => s._id === selectedSchedule);
//     const scheduleStudents = getStudentsForSchedule(selectedSchedule);

//     scheduleStudents.forEach((student) => {
//       const record: AttendanceRecord = {
//         id: `${student.id}-${selectedDate}-${Date.now()}`,
//         studentId: student.id,
//         teacherId: teacher.id,
//         batchId: student.batchId || '',
//         subjectId: schedule?.subjectId || '',
//         scheduleId: selectedSchedule,
//         date: selectedDate,
//         status: attendance[student.id],
//         method: 'manual',
//         timestamp: new Date().toISOString(),
//       };

//       attendanceRecords.push(record);

//       sendEmailNotification(student, attendance[student.id]);
//     });

//     const updatedRecords = [...existingRecords, ...attendanceRecords];
//     localStorage.setItem('attendanceRecords', JSON.stringify(updatedRecords));

//     setTimeout(() => {
//       setIsSaving(false);
//       window.location.href = 'http://localhost:3000';
//     }, 1000);
//   };

//   const getStatusIcon = (status: 'present' | 'absent' | 'late') => {
//     switch (status) {
//       case 'present':
//         return <CheckCircle className="w-5 h-5 text-green-600" />;
//       case 'absent':
//         return <XCircle className="w-5 h-5 text-red-600" />;
//       case 'late':
//         return <Clock className="w-5 h-5 text-yellow-600" />;
//     }
//   };

//   const availableSchedules = getSchedulesForDate(selectedDate);
//   const currentStudents = selectedSchedule ? getStudentsForSchedule(selectedSchedule) : [];
//   const selectedScheduleDetails = schedules.find((s) => s._id === selectedSchedule);
//   const selectedSubject = subjects.find((s) => s._id === selectedScheduleDetails?.subjectId);
//   const selectedBatch = batches.find((b) => b._id === selectedScheduleDetails?.batchId);

//   return (
//     <div className="space-y-6">
//       {/* Notifications */}
//       {notifications.length > 0 && (
//         <div className="space-y-2">
//           {notifications.map((notification, index) => (
//             <div
//               key={index}
//               className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center space-x-2"
//             >
//               <Mail className="w-4 h-4 text-blue-600" />
//               <span className="text-sm text-blue-700">{notification}</span>
//             </div>
//           ))}
//         </div>
//       )}

//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//         {/* Header */}
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
//           <h3 className="text-lg font-semibold text-gray-900">Take Attendance</h3>
//           <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
//             <label className="flex items-center space-x-2">
//               <span className="text-sm font-medium text-gray-700">Date:</span>
//               <input
//                 type="date"
//                 value={selectedDate}
//                 onChange={(e) => {
//                   setSelectedDate(e.target.value);
//                   setSelectedSchedule('');
//                 }}
//                 className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//             </label>

//             <label className="flex items-center space-x-2">
//               <span className="text-sm font-medium text-gray-700">Class:</span>
//               <select
//                 value={selectedSchedule}
//                 onChange={(e) => setSelectedSchedule(e.target.value)}
//                 className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 disabled={availableSchedules.length === 0}
//               >
//                 <option value="">Select Class</option>
//                 {availableSchedules.map((schedule) => {
//                   const subject = subjects.find((s) => s._id === schedule.subjectId);
//                   const batch = batches.find((b) => b._id === schedule.batchId);
//                   return (
//                     <option key={schedule._id} value={schedule._id}>
//                       {subject?.name} - {batch?.name} ({schedule.startTime}-{schedule.endTime})
//                     </option>
//                   );
//                 })}
//               </select>
//             </label>

//             <button
//               onClick={handleSaveAttendance}
//               disabled={isSaving || !selectedSchedule || currentStudents.length === 0}
//               className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             >
//               {isSaving ? (
//                 <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
//               ) : (
//                 <Save className="w-4 h-4" />
//               )}
//               <span>{isSaving ? 'Saving...' : 'Save Attendance'}</span>
//             </button>
//           </div>
//         </div>

//         {/* Class Info */}
//         {selectedSchedule && selectedScheduleDetails && (
//           <div className="bg-blue-50 rounded-lg p-4 mb-6">
//             <h4 className="font-medium text-blue-900 mb-2">Class Information</h4>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-800">
//               <div>
//                 <span className="font-medium">Subject:</span> {selectedSubject?.name} ({selectedSubject?.code})
//               </div>
//               <div>
//                 <span className="font-medium">Batch:</span> {selectedBatch?.name} ({selectedBatch?.program})
//               </div>
//               <div>
//                 <span className="font-medium">Time:</span> {selectedScheduleDetails.startTime} -{' '}
//                 {selectedScheduleDetails.endTime}
//               </div>
//             </div>
//           </div>
//         )}

//         {availableSchedules.length === 0 && (
//           <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
//             <p className="text-yellow-800">No classes scheduled for the selected date.</p>
//           </div>
//         )}

//         {/* Student Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="border-b border-gray-200">
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Student Name</th>
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Email</th>
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Roll Number</th>
//                 <th className="text-center py-3 px-4 font-medium text-gray-500">Present</th>
//                 <th className="text-center py-3 px-4 font-medium text-gray-500">Absent</th>
//                 <th className="text-center py-3 px-4 font-medium text-gray-500">Late</th>
//               </tr>
//             </thead>
//             <tbody>
//               {currentStudents.map((student) => {
//                 const rollNumber = student.rollNumber || 'N/A';
//                 return (
//                   <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
//                     <td className="py-4 px-4">
//                       <div>
//                         <p className="font-medium text-gray-900">{student.name}</p>
//                         <p className="text-sm text-gray-500">ID: {student.id}</p>
//                       </div>
//                     </td>
//                     <td className="py-4 px-4 text-sm text-gray-500">{student.email}</td>
//                     <td className="py-4 px-4 text-sm text-gray-500">{rollNumber}</td>
//                     <td className="py-4 px-4 text-center">
//                       <button
//                         onClick={() => handleAttendanceChange(student.id, 'present')}
//                         className={`p-2 rounded-full transition-colors ${
//                           attendance[student.id] === 'present'
//                             ? 'bg-green-100 text-green-600'
//                             : 'text-gray-400 hover:bg-green-50 hover:text-green-600'
//                         }`}
//                       >
//                         <CheckCircle className="w-6 h-6" />
//                       </button>
//                     </td>
//                     <td className="py-4 px-4 text-center">
//                       <button
//                         onClick={() => handleAttendanceChange(student.id, 'absent')}
//                         className={`p-2 rounded-full transition-colors ${
//                           attendance[student.id] === 'absent'
//                             ? 'bg-red-100 text-red-600'
//                             : 'text-gray-400 hover:bg-red-50 hover:text-red-600'
//                         }`}
//                       >
//                         <XCircle className="w-6 h-6" />
//                       </button>
//                     </td>
//                     <td className="py-4 px-4 text-center">
//                       <button
//                         onClick={() => handleAttendanceChange(student.id, 'late')}
//                         className={`p-2 rounded-full transition-colors ${
//                           attendance[student.id] === 'late'
//                             ? 'bg-yellow-100 text-yellow-600'
//                             : 'text-gray-400 hover:bg-yellow-50 hover:text-yellow-600'
//                         }`}
//                       >
//                         <Clock className="w-6 h-6" />
//                       </button>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>

//         {currentStudents.length === 0 && selectedSchedule && (
//           <div className="text-center py-8">
//             <p className="text-gray-500">No students found for the selected class</p>
//           </div>
//         )}

//         {!selectedSchedule && (
//           <div className="text-center py-8">
//             <p className="text-gray-500">Please select a date and class to take attendance</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };







// import React, { useState, useEffect } from 'react';
// import { User, AttendanceRecord, ClassSchedule, Batch, Subject } from '../../types/User';
// import { CheckCircle, XCircle, Clock, Mail, Save } from 'lucide-react';

// interface AttendanceManagerProps {
//   teacher: User;
//   students: any[]; // students from backend (MongoDB)
//   schedules: ClassSchedule[];
//   batches: Batch[];
//   subjects: Subject[];
// }

// export const AttendanceManager: React.FC<AttendanceManagerProps> = ({
//   teacher,
//   students,
//   schedules,
//   batches,
//   subjects,
// }) => {

//   const [attendance, setAttendance] = useState<{ [studentId: string]: 'present' | 'absent' | 'late' }>({});
//   const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
//   const [selectedSchedule, setSelectedSchedule] = useState('');
//   const [isSaving, setIsSaving] = useState(false);

//   /* ==============================
//      Initialize Attendance State
//   ============================== */

//   useEffect(() => {
//     const initialAttendance: { [studentId: string]: 'present' | 'absent' | 'late' } = {};

//     students.forEach((student: any) => {
//       initialAttendance[student._id] = 'present';
//     });

//     setAttendance(initialAttendance);
//   }, [students]);

//   /* ==============================
//      Set Date to Today on Mount
//   ============================== */

//   useEffect(() => {
//     setSelectedDate(new Date().toISOString().split('T')[0]);
//   }, []);

//   /* ==============================
//      Get Schedules For Selected Date
//   ============================== */

//   const getSchedulesForDate = (date: string) => {
//     const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
//     return schedules.filter((schedule) => schedule.dayOfWeek === dayOfWeek);
//   };

//   /* ==============================
//      Get Students For Selected Class
//   ============================== */

//   const getStudentsForSchedule = (scheduleId: string) => {
//     const schedule = schedules.find((s) => s._id === scheduleId);
//     if (!schedule) return [];

//     return students.filter(
//       (student: any) => student.batchId === schedule.batchId
//     );
//   };

//   /* ==============================
//      Change Attendance Status
//   ============================== */

//   const handleAttendanceChange = (
//     studentId: string,
//     status: 'present' | 'absent' | 'late'
//   ) => {
//     setAttendance((prev) => ({ ...prev, [studentId]: status }));
//   };

//   /* ==============================
//      Save Attendance To Backend
//   ============================== */

//   const handleSaveAttendance = async () => {
//     if (!selectedSchedule) {
//       alert('Please select a class schedule');
//       return;
//     }

//     setIsSaving(true);

//     const schedule = schedules.find((s) => s._id === selectedSchedule);
//     const scheduleStudents = getStudentsForSchedule(selectedSchedule);

//     const records = scheduleStudents.map((student: any) => ({
//       studentId: student._id,
//       status: attendance[student._id],
//     }));

//     try {
//       const response = await fetch("http://localhost:5000/api/attendance", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           teacherId: teacher.id,
//           batchId: schedule?.batchId,
//           subjectId: schedule?.subjectId,
//           scheduleId: selectedSchedule,
//           date: selectedDate,
//           records
//         })
//       });

//       if (!response.ok) {
//         throw new Error("Failed to save attendance");
//       }

//       alert("Attendance saved successfully!");

//     } catch (error) {
//       console.error(error);
//       alert("Error saving attendance");
//     }

//     setIsSaving(false);
//   };

//   /* ==============================
//      UI Rendering
//   ============================== */

//   const availableSchedules = getSchedulesForDate(selectedDate);
//   const currentStudents = selectedSchedule ? getStudentsForSchedule(selectedSchedule) : [];

//   const selectedScheduleDetails = schedules.find((s) => s._id === selectedSchedule);
//   const selectedSubject = subjects.find((s) => s._id === selectedScheduleDetails?.subjectId);
//   const selectedBatch = batches.find((b) => b._id === selectedScheduleDetails?.batchId);

//   return (
//     <div className="space-y-6">

//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

//         {/* Header */}
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
//           <h3 className="text-lg font-semibold text-gray-900">Take Attendance</h3>

//           <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">

//             <label className="flex items-center space-x-2">
//               <span className="text-sm font-medium text-gray-700">Date:</span>
//               <input
//                 type="date"
//                 value={selectedDate}
//                 onChange={(e) => {
//                   setSelectedDate(e.target.value);
//                   setSelectedSchedule('');
//                 }}
//                 className="px-3 py-2 border border-gray-300 rounded-lg"
//               />
//             </label>

//             <label className="flex items-center space-x-2">
//               <span className="text-sm font-medium text-gray-700">Class:</span>
//               <select
//                 value={selectedSchedule}
//                 onChange={(e) => setSelectedSchedule(e.target.value)}
//                 className="px-3 py-2 border border-gray-300 rounded-lg"
//                 disabled={availableSchedules.length === 0}
//               >
//                 <option value="">Select Class</option>
//                 {availableSchedules.map((schedule) => {
//                   const subject = subjects.find((s) => s._id === schedule.subjectId);
//                   const batch = batches.find((b) => b._id === schedule.batchId);

//                   return (
//                     <option key={schedule._id} value={schedule._id}>
//                       {subject?.name} - {batch?.name} ({schedule.startTime}-{schedule.endTime})
//                     </option>
//                   );
//                 })}
//               </select>
//             </label>

//             <button
//               onClick={handleSaveAttendance}
//               disabled={isSaving || !selectedSchedule || currentStudents.length === 0}
//               className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
//             >
//               {isSaving ? "Saving..." : (
//                 <>
//                   <Save className="w-4 h-4" />
//                   <span>Save Attendance</span>
//                 </>
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Class Info */}
//         {selectedSchedule && selectedScheduleDetails && (
//           <div className="bg-blue-50 rounded-lg p-4 mb-6">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
//               <div><strong>Subject:</strong> {selectedSubject?.name}</div>
//               <div><strong>Batch:</strong> {selectedBatch?.name}</div>
//               <div><strong>Time:</strong> {selectedScheduleDetails.startTime} - {selectedScheduleDetails.endTime}</div>
//             </div>
//           </div>
//         )}

//         {/* Students Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="border-b">
//                 <th className="py-3 px-4 text-left">Student</th>
//                 <th className="py-3 px-4 text-left">Email</th>
//                 <th className="py-3 px-4 text-left">Roll</th>
//                 <th className="py-3 px-4 text-center">Present</th>
//                 <th className="py-3 px-4 text-center">Absent</th>
//                 <th className="py-3 px-4 text-center">Late</th>
//               </tr>
//             </thead>

//             <tbody>
//               {currentStudents.map((student: any) => (
//                 <tr key={student._id} className="border-b hover:bg-gray-50">

//                   <td className="py-4 px-4">
//                     <div>
//                       <p className="font-medium">{student.name}</p>
//                       <p className="text-sm text-gray-500">{student._id}</p>
//                     </div>
//                   </td>

//                   <td className="py-4 px-4 text-sm">{student.email}</td>
//                   <td className="py-4 px-4 text-sm">{student.rollNumber || 'N/A'}</td>

//                   <td className="text-center">
//                     <button
//                       onClick={() => handleAttendanceChange(student._id, 'present')}
//                       className={`p-2 ${attendance[student._id] === 'present' ? 'text-green-600' : 'text-gray-400'}`}
//                     >
//                       <CheckCircle className="w-6 h-6" />
//                     </button>
//                   </td>

//                   <td className="text-center">
//                     <button
//                       onClick={() => handleAttendanceChange(student._id, 'absent')}
//                       className={`p-2 ${attendance[student._id] === 'absent' ? 'text-red-600' : 'text-gray-400'}`}
//                     >
//                       <XCircle className="w-6 h-6" />
//                     </button>
//                   </td>

//                   <td className="text-center">
//                     <button
//                       onClick={() => handleAttendanceChange(student._id, 'late')}
//                       className={`p-2 ${attendance[student._id] === 'late' ? 'text-yellow-600' : 'text-gray-400'}`}
//                     >
//                       <Clock className="w-6 h-6" />
//                     </button>
//                   </td>

//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//       </div>
//     </div>
//   );
// };




import React, { useState, useEffect } from 'react';
import { User, AttendanceRecord, ClassSchedule, Batch, Subject } from '../../types/User';
import { CheckCircle, XCircle, Clock, Mail, Save } from 'lucide-react';

interface AttendanceManagerProps {
  teacher: User;
  students: any[]; // students from backend (MongoDB)
  schedules: ClassSchedule[];
  batches: Batch[];
  subjects: Subject[];
}

export const AttendanceManager: React.FC<AttendanceManagerProps> = ({
  teacher,
  students,
  schedules,
  batches,
  subjects,
}) => {

  const [attendance, setAttendance] = useState<{ [studentId: string]: 'present' | 'absent' | 'late' }>({});
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSchedule, setSelectedSchedule] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  /* ==============================
     Initialize Attendance State
  ============================== */

  useEffect(() => {
    const initialAttendance: { [studentId: string]: 'present' | 'absent' | 'late' } = {};

    students.forEach((student: any) => {
      initialAttendance[student._id] = 'present';
    });

    setAttendance(initialAttendance);
  }, [students]);

  /* ==============================
     Set Date to Today on Mount
  ============================== */

  useEffect(() => {
    setSelectedDate(new Date().toISOString().split('T')[0]);
  }, []);

  /* ==============================
     Get Schedules For Selected Date
  ============================== */

  const getSchedulesForDate = (date: string) => {
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
    return schedules.filter((schedule) => schedule.dayOfWeek === dayOfWeek);
  };

  /* ==============================
     Get Students For Selected Class
  ============================== */

  const getStudentsForSchedule = (scheduleId: string) => {
    const schedule = schedules.find((s) => s._id === scheduleId);
    if (!schedule) return [];

    return students.filter(
      (student: any) => student.batchId === schedule.batchId
    );
  };

  /* ==============================
     Change Attendance Status
  ============================== */

  const handleAttendanceChange = (
    studentId: string,
    status: 'present' | 'absent' | 'late'
  ) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  /* ==============================
     Save Attendance To Backend
  ============================== */

  const handleSaveAttendance = async () => {
    if (!selectedSchedule) {
      alert('Please select a class schedule');
      return;
    }

    setIsSaving(true);

    const schedule = schedules.find((s) => s._id === selectedSchedule);
    const scheduleStudents = getStudentsForSchedule(selectedSchedule);

    const records = scheduleStudents.map((student: any) => ({
      studentId: student._id,
       name: student.name, 
      status: attendance[student._id],
    }));

    try {
      const response = await fetch("http://localhost:5000/api/attendance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          teacherId: teacher.id,
          batchId: schedule?.batchId,
          subjectId: schedule?.subjectId,
          scheduleId: selectedSchedule,
          date: selectedDate,
          records
        })
      });

      if (!response.ok) {
        throw new Error("Failed to save attendance");
      }

      alert("Attendance saved successfully!");

    } catch (error) {
      console.error(error);
      alert("Error saving attendance");
    }

    setIsSaving(false);
  };

  /* ==============================
     UI Rendering
  ============================== */

  const availableSchedules = getSchedulesForDate(selectedDate);
  const currentStudents = selectedSchedule ? getStudentsForSchedule(selectedSchedule) : [];

  const selectedScheduleDetails = schedules.find((s) => s._id === selectedSchedule);
  const selectedSubject = subjects.find((s) => s._id === selectedScheduleDetails?.subjectId);
  const selectedBatch = batches.find((b) => b._id === selectedScheduleDetails?.batchId);

  return (
    <div className="space-y-6">

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Take Attendance</h3>

          <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">

            <label className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Date:</span>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedSchedule('');
                }}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              />
            </label>

            <label className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Class:</span>
              <select
                value={selectedSchedule}
                onChange={(e) => setSelectedSchedule(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg"
                disabled={availableSchedules.length === 0}
              >
                <option value="">Select Class</option>
                {availableSchedules.map((schedule) => {
                  const subject = subjects.find((s) => s._id === schedule.subjectId);
                  const batch = batches.find((b) => b._id === schedule.batchId);

                  return (
                    <option key={schedule._id} value={schedule._id}>
                      {subject?.name} - {batch?.name} ({schedule.startTime}-{schedule.endTime})
                    </option>
                  );
                })}
              </select>
            </label>

            <button
              onClick={handleSaveAttendance}
              disabled={isSaving || !selectedSchedule || currentStudents.length === 0}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
            >
              {isSaving ? "Saving..." : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Attendance</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Class Info */}
        {selectedSchedule && selectedScheduleDetails && (
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div><strong>Subject:</strong> {selectedSubject?.name}</div>
              <div><strong>Batch:</strong> {selectedBatch?.name}</div>
              <div><strong>Time:</strong> {selectedScheduleDetails.startTime} - {selectedScheduleDetails.endTime}</div>
            </div>
          </div>
        )}

        {/* Students Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-4 text-left">Student</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Roll</th>
                <th className="py-3 px-4 text-center">Present</th>
                <th className="py-3 px-4 text-center">Absent</th>
                <th className="py-3 px-4 text-center">Late</th>
              </tr>
            </thead>

            <tbody>
              {currentStudents.map((student: any) => (
                <tr key={student._id} className="border-b hover:bg-gray-50">

                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-gray-500">{student._id}</p>
                    </div>
                  </td>

                  <td className="py-4 px-4 text-sm">{student.email}</td>
                  <td className="py-4 px-4 text-sm">{student.rollNumber || 'N/A'}</td>

                  <td className="text-center">
                    <button
                      onClick={() => handleAttendanceChange(student._id, 'present')}
                      className={`p-2 ${attendance[student._id] === 'present' ? 'text-green-600' : 'text-gray-400'}`}
                    >
                      <CheckCircle className="w-6 h-6" />
                    </button>
                  </td>

                  <td className="text-center">
                    <button
                      onClick={() => handleAttendanceChange(student._id, 'absent')}
                      className={`p-2 ${attendance[student._id] === 'absent' ? 'text-red-600' : 'text-gray-400'}`}
                    >
                      <XCircle className="w-6 h-6" />
                    </button>
                  </td>

                  <td className="text-center">
                    <button
                      onClick={() => handleAttendanceChange(student._id, 'late')}
                      className={`p-2 ${attendance[student._id] === 'late' ? 'text-yellow-600' : 'text-gray-400'}`}
                    >
                      <Clock className="w-6 h-6" />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
