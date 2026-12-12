// import React, { useState } from 'react';
// import { User, UserRole } from '../../types/User';
// import { ChevronDown, LogIn, Users, BookOpen, Shield } from 'lucide-react';
// import Swal from 'sweetalert2';

// interface LoginPageProps {
//   onLogin: (user: User) => void;
//   onSwitchToRegister: () => void;
// }

// export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSwitchToRegister }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState<UserRole>('student');
//   const [isRoleOpen, setIsRoleOpen] = useState(false);
//   const [error, setError] = useState('');

//   const roleOptions = [
//     { value: 'student' as UserRole, label: 'Student', icon: BookOpen },
//     { value: 'teacher' as UserRole, label: 'Teacher', icon: Users },
//     { value: 'admin' as UserRole, label: 'Administrator', icon: Shield },
//   ];

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');

//     if (!email || !password) {
//       setError('Please fill in all fields');
//       return;
//     }

//     // Get users from localStorage
//     const users = JSON.parse(localStorage.getItem('users') || '[]');
//     const user = users.find((u: User) => u.email === email && u.role === role && u.password === password);

//     if (!user) {
//       const userExists = users.find((u: User) => u.email === email && u.role === role);
//       if (userExists) {
//         Swal.fire({
//           icon: 'error',
//           title: 'Login Failed',
//           text: 'Incorrect password. Please try again.',
//           confirmButtonColor: '#3B82F6'
//         });
//       } else {
//         Swal.fire({
//           icon: 'error',
//           title: 'Login Failed',
//           text: 'User not found. Please check your credentials and role.',
//           confirmButtonColor: '#3B82F6'
//         });
//       }
//       return;
//     }

//     Swal.fire({
//       icon: 'success',
//       title: 'Login Successful!',
//       text: `Welcome back, ${user.name}!`,
//       timer: 1500,
//       showConfirmButton: false
//     });
    
//     setTimeout(() => {
//       onLogin(user);
//     }, 1500);
//   };

//   const selectedRole = roleOptions.find(opt => opt.value === role);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100">
//         <div className="text-center mb-8">
//           <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
//             <LogIn className="w-8 h-8 text-white" />
//           </div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
//           <p className="text-gray-600">Sign in to access your attendance portal</p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {error && (
//             <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
//               {error}
//             </div>
//           )}

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Email Address
//             </label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
//               placeholder="Enter your email"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Password
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
//               placeholder="Enter your password"
//             />
//           </div>

//           <div className="relative">
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Role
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

//           <button
//             type="submit"
//             className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-teal-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-[1.02]"
//           >
//             Sign In
//           </button>
//         </form>

//         <div className="mt-6 text-center">
//           <p className="text-gray-600">
//             Don't have an account?{' '}
//             <button
//               onClick={onSwitchToRegister}
//               className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
//             >
//               Register here
//             </button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };


import React, { useState } from 'react';
import { User, UserRole } from '../../types/User';
import { ChevronDown, LogIn, Users, BookOpen, Shield } from 'lucide-react';
import Swal from 'sweetalert2';

interface LoginPageProps {
  onLogin: (user: User) => void;
  onSwitchToRegister: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [error, setError] = useState('');

  const roleOptions = [
    { value: 'student' as UserRole, label: 'Student', icon: BookOpen },
    { value: 'teacher' as UserRole, label: 'Teacher', icon: Users },
    { value: 'admin' as UserRole, label: 'Administrator', icon: Shield },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password, role })
      });

      const data = await res.json();

      if (!res.ok) {
        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: data.message,
          confirmButtonColor: '#3B82F6'
        });
        return;
      }

      // Store token
      localStorage.setItem("userId", data.user.id);
localStorage.setItem("token", data.token);
localStorage.setItem("role", data.user.role);


      Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: `Welcome back, ${data.user.name}!`,
        timer: 1500,
        showConfirmButton: false
      });

      setTimeout(() => {
        onLogin(data.user);
      }, 1500);

    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Server Error',
        text: 'Unable to connect to server',
        confirmButtonColor: '#3B82F6'
      });
    }
  };

  const selectedRole = roleOptions.find(opt => opt.value === role)!;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
            <LogIn className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to access your attendance portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Enter your password"
            />
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role
            </label>
            <button
              type="button"
              onClick={() => setIsRoleOpen(!isRoleOpen)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <selectedRole.icon className="w-5 h-5 text-gray-500" />
                <span className="text-gray-900">{selectedRole.label}</span>
              </div>
              <ChevronDown className={`w-5 h-5 text-gray-400 ${isRoleOpen ? 'rotate-180' : ''}`} />
            </button>

            {isRoleOpen && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
                {roleOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setRole(option.value);
                      setIsRoleOpen(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center space-x-3"
                  >
                    <option.icon className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-900">{option.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 px-4 rounded-lg font-medium"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <button
              onClick={onSwitchToRegister}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Register here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
