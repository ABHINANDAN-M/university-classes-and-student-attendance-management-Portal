// import React, { useState, useEffect } from 'react';
// import { Batch, User } from '../../types/User';
// import { UserPlus, Plus, Edit, Trash2, Save, X, Upload, Download, Mail } from 'lucide-react';

// interface ApprovedStudent {
//   id: string;
//   name: string;
//   email: string;
//   parentEmail: string;
//   batchId: string;
//   rollNumber: string;
//   createdAt: string;
// }

// export const StudentListManager: React.FC = () => {
//   const [approvedStudents, setApprovedStudents] = useState<ApprovedStudent[]>([]);
//   const [batches, setBatches] = useState<Batch[]>([]);
//   const [registeredUsers, setRegisteredUsers] = useState<User[]>([]);
//   const [showAddStudent, setShowAddStudent] = useState(false);
//   const [editingStudent, setEditingStudent] = useState<ApprovedStudent | null>(null);

//   const [studentForm, setStudentForm] = useState({
//     name: '',
//     email: '',
//     parentEmail: '',
//     batchId: '',
//     rollNumber: '',
//   });

//   useEffect(() => {
//     const savedApprovedStudents = JSON.parse(localStorage.getItem('approvedStudents') || '[]');
//     const savedBatches = JSON.parse(localStorage.getItem('batches') || '[]');
//     const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    
//     setApprovedStudents(savedApprovedStudents);
//     setBatches(savedBatches);
//     setRegisteredUsers(savedUsers.filter((u: User) => u.role === 'student'));
//   }, []);

//   const saveApprovedStudents = (newStudents: ApprovedStudent[]) => {
//     setApprovedStudents(newStudents);
//     localStorage.setItem('approvedStudents', JSON.stringify(newStudents));
//   };

//   const handleAddStudent = () => {
//     if (!studentForm.name || !studentForm.email || !studentForm.parentEmail || 
//         !studentForm.batchId || !studentForm.rollNumber) {
//       return;
//     }

//     // Check if email already exists
//     const emailExists = approvedStudents.some(student => student.email === studentForm.email);
//     if (emailExists) {
//       alert('A student with this email already exists.');
//       return;
//     }

//     const newStudent: ApprovedStudent = {
//       id: Date.now().toString(),
//       ...studentForm,
//       createdAt: new Date().toISOString(),
//     };

//     // Update batch with student ID
//     const updatedBatches = batches.map(batch => 
//       batch.id === studentForm.batchId 
//         ? { ...batch, students: [...(batch.students || []), newStudent.id] }
//         : batch
//     );
//     setBatches(updatedBatches);
//     localStorage.setItem('batches', JSON.stringify(updatedBatches));

//     saveApprovedStudents([...approvedStudents, newStudent]);
//     setStudentForm({
//       name: '',
//       email: '',
//       parentEmail: '',
//       batchId: '',
//       rollNumber: '',
//     });
//     setShowAddStudent(false);
//   };

//   const handleEditStudent = (student: ApprovedStudent) => {
//     setEditingStudent(student);
//     setStudentForm({
//       name: student.name,
//       email: student.email,
//       parentEmail: student.parentEmail,
//       batchId: student.batchId,
//       rollNumber: student.rollNumber,
//     });
//   };

//   const handleUpdateStudent = () => {
//     if (!editingStudent) return;

//     const updatedStudents = approvedStudents.map(student =>
//       student.id === editingStudent.id
//         ? { ...student, ...studentForm }
//         : student
//     );

//     saveApprovedStudents(updatedStudents);
//     setEditingStudent(null);
//     setStudentForm({
//       name: '',
//       email: '',
//       parentEmail: '',
//       batchId: '',
//       rollNumber: '',
//     });
//   };

//   const handleDeleteStudent = (studentId: string) => {
//     if (confirm('Are you sure you want to delete this student from the approved list?')) {
//       const student = approvedStudents.find(s => s.id === studentId);
//       if (student) {
//         // Remove from batch
//         const updatedBatches = batches.map(batch => 
//           batch.id === student.batchId 
//             ? { ...batch, students: (batch.students || []).filter(id => id !== studentId) }
//             : batch
//         );
//         setBatches(updatedBatches);
//         localStorage.setItem('batches', JSON.stringify(updatedBatches));
//       }

//       const updatedStudents = approvedStudents.filter(student => student.id !== studentId);
//       saveApprovedStudents(updatedStudents);
//     }
//   };

//   const handleBulkUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = (e) => {
//       try {
//         const csv = e.target?.result as string;
//         const lines = csv.split('\n');
//         const headers = lines[0].split(',').map(h => h.trim());
        
//         const newStudents: ApprovedStudent[] = [];
        
//         for (let i = 1; i < lines.length; i++) {
//           const values = lines[i].split(',').map(v => v.trim());
//           if (values.length >= 5) {
//             const student: ApprovedStudent = {
//               id: Date.now().toString() + i,
//               name: values[0],
//               email: values[1],
//               parentEmail: values[2],
//               batchId: values[3],
//               rollNumber: values[4],
//               createdAt: new Date().toISOString(),
//             };
//             newStudents.push(student);
//           }
//         }
        
//         saveApprovedStudents([...approvedStudents, ...newStudents]);
//         alert(`Successfully uploaded ${newStudents.length} students.`);
//       } catch (error) {
//         alert('Error parsing CSV file. Please check the format.');
//       }
//     };
//     reader.readAsText(file);
//   };

//   const downloadTemplate = () => {
//     // Get real data from approved students
//     const csvHeaders = 'Name,Email,Parent Email,Batch,Roll Number,Status';
//     const csvRows = approvedStudents.map(student => {
//       const batch = batches.find(b => b.id === student.batchId);
//       const isRegistered = getRegistrationStatus(student.email);
//       return `${student.name},${student.email},${student.parentEmail},"${batch ? `${batch.name} (${batch.program})` : 'Unknown Batch'}",${student.rollNumber},${isRegistered ? 'Registered' : 'Pending'}`;
//     });
    
//     const csvContent = csvHeaders + '\n' + csvRows.join('\n');
//     const blob = new Blob([csvContent], { type: 'text/csv' });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `student_list_${new Date().toISOString().split('T')[0]}.csv`;
//     a.click();
//     window.URL.revokeObjectURL(url);
//   };

//   const getRegistrationStatus = (email: string) => {
//     return registeredUsers.some(user => user.email === email);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//         <div className="flex items-center justify-between mb-6">
//           <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
//             <UserPlus className="w-6 h-6 text-green-600" />
//             <span>Student List Management</span>
//           </h3>
//           <div className="flex space-x-3">
//             <button
//               onClick={downloadTemplate}
//               className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
//             >
//               <Download className="w-4 h-4" />
//               <span>Template</span>
//             </button>
//             <label className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors cursor-pointer">
//               <Upload className="w-4 h-4" />
//               <span>Bulk Upload</span>
//               <input
//                 type="file"
//                 accept=".csv"
//                 onChange={handleBulkUpload}
//                 className="hidden"
//               />
//             </label>
//             <button
//               onClick={() => setShowAddStudent(true)}
//               className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
//             >
//               <Plus className="w-4 h-4" />
//               <span>Add Student</span>
//             </button>
//           </div>
//         </div>

//         {/* Add/Edit Student Form */}
//         {(showAddStudent || editingStudent) && (
//           <div className="bg-gray-50 rounded-lg p-4 mb-6">
//             <h4 className="font-medium text-gray-900 mb-4">
//               {editingStudent ? 'Edit Student' : 'Add New Student'}
//             </h4>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
//                 <input
//                   type="text"
//                   value={studentForm.name}
//                   onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="Enter student name"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Student Email</label>
//                 <input
//                   type="email"
//                   value={studentForm.email}
//                   onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="student@example.com"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Parent Email</label>
//                 <input
//                   type="email"
//                   value={studentForm.parentEmail}
//                   onChange={(e) => setStudentForm({ ...studentForm, parentEmail: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="parent@example.com"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Batch</label>
//                 <select
//                   value={studentForm.batchId}
//                   onChange={(e) => setStudentForm({ ...studentForm, batchId: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 >
//                   <option value="">Select Batch</option>
//                   {batches.map(batch => (
//                     <option key={batch.id} value={batch.id}>
//                       {batch.name} ({batch.program})
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
//                 <input
//                   type="text"
//                   value={studentForm.rollNumber}
//                   onChange={(e) => setStudentForm({ ...studentForm, rollNumber: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="e.g., 2024001"
//                 />
//               </div>
//             </div>
//             <div className="flex space-x-3 mt-4">
//               <button
//                 onClick={editingStudent ? handleUpdateStudent : handleAddStudent}
//                 className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
//               >
//                 <Save className="w-4 h-4" />
//                 <span>{editingStudent ? 'Update' : 'Save'}</span>
//               </button>
//               <button
//                 onClick={() => {
//                   setShowAddStudent(false);
//                   setEditingStudent(null);
//                   setStudentForm({
//                     name: '',
//                     email: '',
//                     parentEmail: '',
//                     batchId: '',
//                     rollNumber: '',
//                   });
//                 }}
//                 className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
//               >
//                 <X className="w-4 h-4" />
//                 <span>Cancel</span>
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Students List */}
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="border-b border-gray-200">
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Name</th>
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Email</th>
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Parent Email</th>
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Batch</th>
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Roll Number</th>
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
//                 <th className="text-left py-3 px-4 font-medium text-gray-500">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {approvedStudents.map((student) => {
//                 const batch = batches.find(b => b.id === student.batchId);
//                 const isRegistered = getRegistrationStatus(student.email);
                
//                 return (
//                   <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
//                     <td className="py-3 px-4 text-sm font-medium text-gray-900">{student.name}</td>
//                     <td className="py-3 px-4 text-sm text-gray-500">{student.email}</td>
//                     <td className="py-3 px-4 text-sm text-gray-500">
//                       <div className="flex items-center space-x-2">
//                         <Mail className="w-4 h-4 text-gray-400" />
//                         <span>{student.parentEmail}</span>
//                       </div>
//                     </td>
//                     <td className="py-3 px-4 text-sm text-gray-500">
//                       {batch ? `${batch.name} (${batch.program})` : 'Unknown Batch'}
//                     </td>
//                     <td className="py-3 px-4 text-sm text-gray-500">{student.rollNumber}</td>
//                     <td className="py-3 px-4">
//                       <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                         isRegistered 
//                           ? 'bg-green-100 text-green-800' 
//                           : 'bg-yellow-100 text-yellow-800'
//                       }`}>
//                         {isRegistered ? 'Registered' : 'Pending'}
//                       </span>
//                     </td>
//                     <td className="py-3 px-4">
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => handleEditStudent(student)}
//                           className="p-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           onClick={() => handleDeleteStudent(student.id)}
//                           className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//           {approvedStudents.length === 0 && (
//             <div className="text-center py-8">
//               <UserPlus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//               <p className="text-gray-500">No approved students yet</p>
//               <p className="text-sm text-gray-400 mt-2">
//                 Add students to allow them to register on the platform
//               </p>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Instructions */}
//       <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//         <h4 className="font-medium text-blue-900 mb-2">Instructions:</h4>
//         <ul className="text-sm text-blue-800 space-y-1">
//           <li>• Only students added to this approved list can register on the platform</li>
//           <li>• Students must use the exact email address listed here during registration</li>
//           <li>• Use the bulk upload feature to add multiple students at once using a CSV file</li>
//           <li>• Download the template to see the required CSV format</li>
//         </ul>
//       </div>
//     </div>
//   );
// };

import React, { useState, useEffect } from 'react';
import { Batch, User } from '../../types/User';
import { UserPlus, Plus, Edit, Trash2, Save, X, Upload, Download, Mail } from 'lucide-react';

interface ApprovedStudent {
  _id?: string;
  name: string;
  email: string;
  parentEmail: string;
  batchId: string;
  rollNumber: string;
  createdAt?: string;
}

export const StudentListManager: React.FC = () => {
  const [approvedStudents, setApprovedStudents] = useState<ApprovedStudent[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([]);
  const [showAddStudent, setShowAddStudent] = useState(false);
  // const [editingStudent, setEditingStudent] = useState<ApprovedStudent | null>(null);

  const [studentForm, setStudentForm] = useState({
    name: '',
    email: '',
    parentEmail: '',
    batchId: '',
    rollNumber: '',
  });

  /* ================================
     ✅ FETCH STUDENTS FROM BACKEND
  ================================= */

  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/api/students");
    const data = await res.json();
    setApprovedStudents(data);
  };

  useEffect(() => {
  fetchStudents();
  fetchBatches();
  fetchUsers();

}, []);
const fetchBatches = async () => {
  const res = await fetch("http://localhost:5000/api/batches");
  const data = await res.json();
  setBatches(data);
};

const fetchUsers = async () => {
  const res = await fetch("http://localhost:5000/api/users");
  const data = await res.json();
  setRegisteredUsers(data.filter((u: User) => u.role === "student"));
};


  //
  

  /* ================================
     ✅ ADD STUDENT (API)
  ================================= */

  const handleAddStudent = async () => {
    if (!studentForm.name || !studentForm.email || !studentForm.parentEmail ||
        !studentForm.batchId || !studentForm.rollNumber) return;

    await fetch("http://localhost:5000/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentForm),
    });

    fetchStudents();
    setShowAddStudent(false);
    setStudentForm({
      name: '',
      email: '',
      parentEmail: '',
      batchId: '',
      rollNumber: '',
    });
  };

  /* ================================
     ✅ DELETE STUDENT
  ================================= */

  const handleDeleteStudent = async (studentId: string) => {
    await fetch(`http://localhost:5000/api/students/${studentId}`, {
      method: "DELETE"
    });
    fetchStudents();
  };

  const getRegistrationStatus = (email: string) => {
    return registeredUsers.some(user => user.email === email);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
            <UserPlus className="w-6 h-6 text-green-600" />
            <span>Student List Management</span>
          </h3>
          <button
            onClick={() => setShowAddStudent(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Add Student</span>
          </button>
        </div>

        {showAddStudent && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Student Name"
                value={studentForm.name}
                onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                className="border p-2 rounded"
              />
              <input
                type="email"
                placeholder="Student Email"
                value={studentForm.email}
                onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                className="border p-2 rounded"
              />
              <input
                type="email"
                placeholder="Parent Email"
                value={studentForm.parentEmail}
                onChange={(e) => setStudentForm({ ...studentForm, parentEmail: e.target.value })}
                className="border p-2 rounded"
              />
              <select
                value={studentForm.batchId}
                onChange={(e) => setStudentForm({ ...studentForm, batchId: e.target.value })}
                className="border p-2 rounded"
              >
                <option value="">Select Batch</option>
                {batches.map(batch => (
                  <option key={batch._id} value={batch._id}>
                    {batch.name} ({batch.program})
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Roll Number"
                value={studentForm.rollNumber}
                onChange={(e) => setStudentForm({ ...studentForm, rollNumber: e.target.value })}
                className="border p-2 rounded"
              />
            </div>

            <div className="flex space-x-3 mt-4">
              <button
                onClick={handleAddStudent}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Save
              </button>
              <button
                onClick={() => setShowAddStudent(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Student Table */}
        <table className="w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Parent Email</th>
              <th>Roll No</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {approvedStudents.map(student => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.parentEmail}</td>
                <td>{student.rollNumber}</td>
                <td>{getRegistrationStatus(student.email) ? 'Registered' : 'Pending'}</td>
                <td>
                  <button
                    onClick={() => handleDeleteStudent(student._id!)}
                    className="text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
