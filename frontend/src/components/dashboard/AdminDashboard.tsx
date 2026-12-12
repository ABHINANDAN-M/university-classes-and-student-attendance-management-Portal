import React, { useState, useEffect } from 'react';
import { User, Batch, Subject, ClassSchedule, AttendanceRecord } from '../../types/User';
import { Users, GraduationCap, BookOpen, Calendar, TrendingUp, UserCheck, Clock, Shield } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { BatchManager } from './BatchManager';
import { ScheduleManager } from './ScheduleManager';
import { StudentListManager } from './StudentListManager';
import { AttendanceChart } from './AttendanceChart';

interface AdminDashboardProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, activeTab, setActiveTab }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [schedules, setSchedules] = useState<ClassSchedule[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [approvedStudents, setApprovedStudents] = useState<any[]>([]);

  useEffect(() => {
    // Load data from localStorage
    const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const savedBatches = JSON.parse(localStorage.getItem('batches') || '[]');
    const savedSubjects = JSON.parse(localStorage.getItem('subjects') || '[]');
    const savedSchedules = JSON.parse(localStorage.getItem('schedules') || '[]');
    const savedAttendance = JSON.parse(localStorage.getItem('attendanceRecords') || '[]');
    const savedApprovedStudents = JSON.parse(localStorage.getItem('approvedStudents') || '[]');
    
    setUsers(savedUsers);
    setBatches(savedBatches);
    setSubjects(savedSubjects);
    setSchedules(savedSchedules);
    setAttendanceRecords(savedAttendance);
    setApprovedStudents(savedApprovedStudents);
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'student-list', label: 'Student List', icon: Users },
    { id: 'batches', label: 'Batches & Subjects', icon: GraduationCap },
    { id: 'schedules', label: 'Class Schedules', icon: Calendar },
    { id: 'users', label: 'User Management', icon: Shield },
    { id: 'reports', label: 'Reports', icon: BookOpen },
  ];

  // Calculate statistics
  const totalStudents = users.filter(u => u.role === 'student').length;
  const totalTeachers = users.filter(u => u.role === 'teacher').length;
  const totalBatches = batches.length;
  const totalSubjects = subjects.length;
  const totalSchedules = schedules.length;
  const approvedStudentsCount = approvedStudents.length;

  // Today's attendance stats
  const today = new Date().toISOString().split('T')[0];
  const todayAttendance = attendanceRecords.filter(r => r.date === today);
  const presentToday = todayAttendance.filter(r => r.status === 'present').length;
  const absentToday = todayAttendance.filter(r => r.status === 'absent').length;

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Total Students"
                value={totalStudents}
                icon={Users}
                color="blue"
              />
              <StatsCard
                title="Total Teachers"
                value={totalTeachers}
                icon={UserCheck}
                color="green"
              />
              <StatsCard
                title="Active Batches"
                value={totalBatches}
                icon={GraduationCap}
                color="purple"
              />
              <StatsCard
                title="Total Subjects"
                value={totalSubjects}
                icon={BookOpen}
                color="orange"
              />
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <StatsCard
                title="Class Schedules"
                value={totalSchedules}
                icon={Calendar}
                color="blue"
              />
              <StatsCard
                title="Present Today"
                value={presentToday}
                icon={UserCheck}
                color="green"
              />
              <StatsCard
                title="Absent Today"
                value={absentToday}
                icon={Clock}
                color="red"
              />
            </div>

            {/* Charts and Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AttendanceChart attendanceRecords={attendanceRecords} />
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Overview</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-blue-900">Approved Students</span>
                    </div>
                    <span className="text-blue-700 font-semibold">{approvedStudentsCount}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <UserCheck className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-green-900">Registered Students</span>
                    </div>
                    <span className="text-green-700 font-semibold">{totalStudents}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-purple-600" />
                      <span className="font-medium text-purple-900">Active Schedules</span>
                    </div>
                    <span className="text-purple-700 font-semibold">{totalSchedules}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <BookOpen className="w-5 h-5 text-orange-600" />
                      <span className="font-medium text-orange-900">Total Subjects</span>
                    </div>
                    <span className="text-orange-700 font-semibold">{totalSubjects}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  onClick={() => setActiveTab('student-list')}
                  className="p-4 text-left rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                >
                  <Users className="w-6 h-6 text-blue-600 mb-2" />
                  <h4 className="font-medium text-gray-900">Manage Students</h4>
                  <p className="text-sm text-gray-500">Add and approve students</p>
                </button>
                
                <button
                  onClick={() => setActiveTab('batches')}
                  className="p-4 text-left rounded-lg border border-gray-200 hover:bg-green-50 hover:border-green-300 transition-colors"
                >
                  <GraduationCap className="w-6 h-6 text-green-600 mb-2" />
                  <h4 className="font-medium text-gray-900">Manage Batches</h4>
                  <p className="text-sm text-gray-500">Create batches and subjects</p>
                </button>
                
                <button
                  onClick={() => setActiveTab('schedules')}
                  className="p-4 text-left rounded-lg border border-gray-200 hover:bg-purple-50 hover:border-purple-300 transition-colors"
                >
                  <Calendar className="w-6 h-6 text-purple-600 mb-2" />
                  <h4 className="font-medium text-gray-900">Class Schedules</h4>
                  <p className="text-sm text-gray-500">Manage class timetables</p>
                </button>
                
                <button
                  onClick={() => setActiveTab('reports')}
                  className="p-4 text-left rounded-lg border border-gray-200 hover:bg-orange-50 hover:border-orange-300 transition-colors"
                >
                  <BookOpen className="w-6 h-6 text-orange-600 mb-2" />
                  <h4 className="font-medium text-gray-900">View Reports</h4>
                  <p className="text-sm text-gray-500">Attendance analytics</p>
                </button>
              </div>
            </div>
          </div>
        );
      
      case 'student-list':
        return <StudentListManager />;
      
      case 'batches':
        return <BatchManager />;
      
      case 'schedules':
        return <ScheduleManager />;
      
      case 'users':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">User Management</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Email</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Role</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Joined</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{user.name}</td>
                      <td className="py-3 px-4 text-sm text-gray-500">{user.email}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                          user.role === 'admin' ? 'bg-red-100 text-red-800' :
                          user.role === 'teacher' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      
      case 'reports':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Attendance Reports</h3>
              
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Total Attendance Records</h4>
                  <p className="text-2xl font-bold text-blue-700">{attendanceRecords.length}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-medium text-green-900 mb-2">Overall Attendance Rate</h4>
                  <p className="text-2xl font-bold text-green-700">
                    {attendanceRecords.length > 0 
                      ? Math.round((attendanceRecords.filter(r => r.status === 'present').length / attendanceRecords.length) * 100)
                      : 0}%
                  </p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4">
                  <h4 className="font-medium text-orange-900 mb-2">Active Classes Today</h4>
                  <p className="text-2xl font-bold text-orange-700">{todayAttendance.length}</p>
                </div>
              </div>

              {/* Recent Attendance Records */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-500">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-500">Student</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-500">Teacher</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-500">Subject</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-500">Method</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceRecords.slice(0, 10).reverse().map((record) => {
                      const student = users.find(u => u.id === record.studentId);
                      const teacher = users.find(u => u.id === record.teacherId);
                      const subject = subjects.find(s => s.id === record.subjectId);
                      
                      return (
                        <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-500">
                            {new Date(record.date).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-900">
                            {student ? student.name : 'Unknown Student'}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-500">
                            {teacher ? teacher.name : 'System'}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-500">
                            {subject ? subject.name : 'Unknown Subject'}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              record.status === 'present' ? 'bg-green-100 text-green-800' :
                              record.status === 'absent' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {record.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-500 capitalize">
                            {record.method}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {attendanceRecords.length === 0 && (
                  <div className="text-center py-8">
                    <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No attendance records found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {renderContent()}
    </div>
  );
};