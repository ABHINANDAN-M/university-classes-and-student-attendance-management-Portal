// import React, { useState } from 'react';
// import { User, UserRole } from '../../types/User';
// import { ChevronDown, UserPlus, Users, BookOpen, Shield } from 'lucide-react';
// import Swal from 'sweetalert2';

// interface RegisterPageProps {
//   onRegister: (user: User) => void;
//   onSwitchToLogin: () => void;
// }

// export const RegisterPage: React.FC<RegisterPageProps> = ({ onRegister, onSwitchToLogin }) => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//     parentEmail: '',
//   });
//   const [role, setRole] = useState<UserRole>('student');
//   const [isRoleOpen, setIsRoleOpen] = useState(false);

//   const roleOptions = [
//     { value: 'student' as UserRole, label: 'Student', icon: BookOpen },
//     { value: 'teacher' as UserRole, label: 'Teacher', icon: Users },
//     { value: 'admin' as UserRole, label: 'Administrator', icon: Shield },
//   ];

//   const handleInputChange = (field: string, value: string) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Incomplete Form',
//         text: 'Please fill in all required fields',
//         confirmButtonColor: '#3B82F6'
//       });
//       return;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Password Mismatch',
//         text: 'Passwords do not match. Please try again.',
//         confirmButtonColor: '#3B82F6'
//       });
//       return;
//     }

//     if (role === 'student' && !formData.parentEmail) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Missing Information',
//         text: 'Parent email is required for students',
//         confirmButtonColor: '#3B82F6'
//       });
//       return;
//     }

//     // Get existing users
//     const users = JSON.parse(localStorage.getItem('users') || '[]');
    
//     // Check if user already exists
//     if (users.some((u: User) => u.email === formData.email)) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Email Already Exists',
//         text: 'A user with this email already exists. Please use a different email.',
//         confirmButtonColor: '#3B82F6'
//       });
//       return;
//     }

//     // Check if student email is in approved list (only for students)
//     if (role === 'student') {
//       const approvedStudents = JSON.parse(localStorage.getItem('approvedStudents') || '[]');
//       const isApproved = approvedStudents.some((student: any) => student.email === formData.email);
      
//       if (!isApproved) {
//         Swal.fire({
//           icon: 'error',
//           title: 'Registration Not Allowed',
//           text: 'Your email is not in the approved student list. Please contact the administrator to get approval first.',
//           confirmButtonColor: '#3B82F6'
//         });
//         return;
//       }
//     }
    
//     const newUser: User = {
//       id: Date.now().toString(),
//       name: formData.name,
//       email: formData.email,
//       password: formData.password,
//       role,
//       createdAt: new Date().toISOString(),
//       isApproved: role === 'student' ? true : undefined,
//       ...(role === 'student' && { parentEmail: formData.parentEmail }),
//     };

//     // Save user to localStorage
//     users.push(newUser);
//     localStorage.setItem('users', JSON.stringify(users));

//     Swal.fire({
//       icon: 'success',
//       title: 'Registration Successful!',
//       text: `Welcome to AttendanceHub, ${formData.name}!`,
//       timer: 2000,
//       showConfirmButton: false
//     });
    
//     setTimeout(() => {
//       onRegister(newUser);
//     }, 2000);
//   };

//   const selectedRole = roleOptions.find(opt => opt.value === role);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100">
//         <div className="text-center mb-8">
//           <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
//             <UserPlus className="w-8 h-8 text-white" />
//           </div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
//           <p className="text-gray-600">Join our attendance management system</p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Full Name *
//             </label>
//             <input
//               type="text"
//               value={formData.name}
//               onChange={(e) => handleInputChange('name', e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
//               placeholder="Enter your full name"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Email Address *
//             </label>
//             <input
//               type="email"
//               value={formData.email}
//               onChange={(e) => handleInputChange('email', e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
//               placeholder="Enter your email"
//             />
//             {role === 'student' && (
//               <p className="text-xs text-gray-500 mt-1">
//                 Note: Your email must be pre-approved by the administrator
//               </p>
//             )}
//           </div>

//           <div className="relative">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Role *
//             </label>
//             <button
//               type="button"
//               onClick={() => setIsRoleOpen(!isRoleOpen)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white flex items-center justify-between hover:border-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
//             >
//               <div className="flex items-center space-x-3">
//                 <selectedRole.icon className="w-5 h-5 text-gray-500" />
//                 <span className="text-gray-900">{selectedRole.label}</span>
//               </div>
//               <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isRoleOpen ? 'rotate-180' : ''}`} />
//             </button>

//             {isRoleOpen && (
//               <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
//                 {roleOptions.map((option) => (
//                   <button
//                     key={option.value}
//                     type="button"
//                     onClick={() => {
//                       setRole(option.value);
//                       setIsRoleOpen(false);
//                     }}
//                     className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center space-x-3 first:rounded-t-lg last:rounded-b-lg transition-colors"
//                   >
//                     <option.icon className="w-5 h-5 text-gray-500" />
//                     <span className="text-gray-900">{option.label}</span>
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {role === 'student' && (
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Parent Email *
//               </label>
//               <input
//                 type="email"
//                 value={formData.parentEmail}
//                 onChange={(e) => handleInputChange('parentEmail', e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
//                 placeholder="Enter parent's email"
//               />
//             </div>
//           )}

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Password *
//             </label>
//             <input
//               type="password"
//               value={formData.password}
//               onChange={(e) => handleInputChange('password', e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
//               placeholder="Create a password"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Confirm Password *
//             </label>
//             <input
//               type="password"
//               value={formData.confirmPassword}
//               onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
//               placeholder="Confirm your password"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-teal-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-[1.02]"
//           >
//             Create Account
//           </button>
//         </form>

//         <div className="mt-6 text-center">
//           <p className="text-gray-600">
//             Already have an account?{' '}
//             <button
//               onClick={onSwitchToLogin}
//               className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
//             >
//               Sign in here
//             </button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };


import React, { useState } from 'react';
import { UserRole } from '../../types/User';
import { ChevronDown, UserPlus, Users, BookOpen, Shield } from 'lucide-react';
import Swal from 'sweetalert2';

interface RegisterPageProps {
  onSwitchToLogin: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    parentEmail: '',
  });

  const [role, setRole] = useState<UserRole>('student');
  const [isRoleOpen, setIsRoleOpen] = useState(false);

  const roleOptions = [
    { value: 'student' as UserRole, label: 'Student', icon: BookOpen },
    { value: 'teacher' as UserRole, label: 'Teacher', icon: Users },
    { value: 'admin' as UserRole, label: 'Administrator', icon: Shield },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      Swal.fire({ icon: 'error', title: 'Incomplete Form', text: 'Fill all fields' });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Swal.fire({ icon: 'error', title: 'Password Mismatch' });
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role,
          parentEmail: formData.parentEmail
        })
      });

      const data = await res.json();

      if (!res.ok) {
        Swal.fire({ icon: 'error', title: 'Registration Failed', text: data.message });
        return;
      }

      Swal.fire({
        icon: 'success',
        title: 'Registration Successful!',
        timer: 1500,
        showConfirmButton: false
      });

      setTimeout(() => {
        onSwitchToLogin();
      }, 1500);

    } catch (error) {
      console.error('Registration error:', error);
      Swal.fire({ icon: 'error', title: 'Server Error' });
    }
  };

  const selectedRole = roleOptions.find(opt => opt.value === role)!;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p className="text-gray-500 text-sm">Join our attendance management system</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Full Name */}
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Role Dropdown */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role *
            </label>

            <div
              onClick={() => setIsRoleOpen(!isRoleOpen)}
              className="w-full px-4 py-3 border rounded-lg cursor-pointer flex items-center justify-between bg-white focus:outline-none"
            >
              <div className="flex items-center gap-2">
                <selectedRole.icon className="w-5 h-5 text-gray-600" />
                <span>{selectedRole.label}</span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${isRoleOpen ? 'rotate-180' : ''
                  }`}
              />
            </div>

            {isRoleOpen && (
              <div className="absolute mt-2 w-full bg-white border rounded-lg shadow-md z-10">
                {roleOptions.map((option) => (
                  <div
                    key={option.value}
                    onClick={() => {
                      setRole(option.value);
                      setIsRoleOpen(false);
                    }}
                    className="flex items-center gap-2 px-4 py-3 hover:bg-gray-100 cursor-pointer"
                  >
                    <option.icon className="w-5 h-5 text-gray-600" />
                    <span>{option.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Parent Email (Only for Student) */}
          {role === 'student' && (
            <input
              type="email"
              placeholder="Parent Email"
              value={formData.parentEmail}
              onChange={(e) => handleInputChange('parentEmail', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Confirm Password */}
          <input
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 rounded-lg hover:opacity-90 transition"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <button onClick={onSwitchToLogin} className="text-blue-600 hover:underline">
            Already have an account? Sign in here
          </button>
        </div>
      </div>
    </div>
  );
};
