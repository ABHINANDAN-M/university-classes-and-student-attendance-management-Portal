import React, { useState, useEffect } from 'react';
import { User, AttendanceRecord, ClassSchedule, Batch, Subject } from '../../types/User';
import { Users, CheckCircle, Clock, Calendar, UserCheck } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { AttendanceManager } from './AttendanceManager';
import { FaceRecognitionSystem } from './FaceRecognitionSystem';
import { TeacherScheduleView } from './TeacherScheduleView';

interface TeacherDashboardProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user, activeTab, setActiveTab }) => {
  const [students, setStudents] = useState<User[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [mySchedules, setMySchedules] = useState<ClassSchedule[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const teacherId = user.id; // coming from logged-in user

        const [
          usersRes,
          attendanceRes,
          schedulesRes,
          batchesRes,
          subjectsRes
        ] = await Promise.all([
          fetch("http://localhost:5000/api/students"),
          fetch(`http://localhost:5000/api/attendance/teacher/${teacherId}`),
          fetch(`http://localhost:5000/api/schedules/teacher/${teacherId}`),
          fetch("http://localhost:5000/api/batches"),
          fetch("http://localhost:5000/api/subjects")
        ]);

        if (!usersRes.ok) throw new Error("Failed to fetch users");
        if (!attendanceRes.ok) throw new Error("Failed to fetch attendance");
        if (!schedulesRes.ok) throw new Error("Failed to fetch schedules");
        if (!batchesRes.ok) throw new Error("Failed to fetch batches");
        if (!subjectsRes.ok) throw new Error("Failed to fetch subjects");

        const studentsData = await usersRes.json();

        const attendanceData = await attendanceRes.json();
        const schedulesData = await schedulesRes.json();
        const batchesData = await batchesRes.json();
        const subjectsData = await subjectsRes.json();

        // Only students
        setStudents(studentsData);
        // setStudents(registeredStudents);
        setAttendanceRecords(attendanceData);
        setMySchedules(schedulesData);
        setBatches(batchesData);
        setSubjects(subjectsData);

      } catch (error) {
        console.error("Error loading teacher dashboard:", error);
        setStudents([]);
        setAttendanceRecords([]);
        setMySchedules([]);
        setBatches([]);
        setSubjects([]);
      }
    };

    fetchData();
  }, [user.id]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Users },
    { id: 'my-schedule', label: 'My Schedule', icon: Calendar },
    { id: 'take-attendance', label: 'Take Attendance', icon: UserCheck },
    { id: 'face-recognition', label: 'Face Recognition', icon: CheckCircle },
    { id: 'records', label: 'Records', icon: Calendar },
  ];

  const todayAttendance = attendanceRecords.filter(r => 
    new Date(r.date).toDateString() === new Date().toDateString()
  );

  const presentCount = todayAttendance.filter(r => r.status === 'present').length;
  const absentCount = todayAttendance.filter(r => r.status === 'absent').length;
  const lateCount = todayAttendance.filter(r => r.status === 'late').length;

  // Get students from teacher's assigned batches
  const getMyStudents = () => {
    const myBatchIds = mySchedules.map(s => s.batchId);
    const myStudents = students.filter(student => myBatchIds.includes(student.batchId || ''));
    console.log('My batch IDs:', myBatchIds);
    console.log('All students:', students);
    console.log('My students:', myStudents);
    return myStudents;
  };

  const myStudents = getMyStudents();
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="My Students"
                value={myStudents.length}
                icon={Users}
                color="blue"
              />
              <StatsCard
                title="Present Today"
                value={presentCount}
                icon={CheckCircle}
                color="green"
              />
              <StatsCard
                title="Absent Today"
                value={absentCount}
                icon={Clock}
                color="red"
              />
              <StatsCard
                title="Late Today"
                value={lateCount}
                icon={Clock}
                color="yellow"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Attendance Summary</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Attendance Rate</span>
                    <span className="text-lg font-semibold text-gray-900">
                      {myStudents.length > 0 ? Math.round((presentCount / myStudents.length) * 100) : 0}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${myStudents.length > 0 ? (presentCount / myStudents.length) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setActiveTab('take-attendance')}
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <UserCheck className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-gray-900">Take Manual Attendance</span>
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab('face-recognition')}
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-green-50 hover:border-green-300 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-gray-900">Face Recognition Attendance</span>
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab('my-schedule')}
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-purple-50 hover:border-purple-300 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-purple-600" />
                      <span className="font-medium text-gray-900">View My Schedule</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'my-schedule':
        return <TeacherScheduleView schedules={mySchedules} batches={batches} subjects={subjects} />;
      
      case 'take-attendance':
        return <AttendanceManager teacher={user} students={myStudents} schedules={mySchedules} batches={batches} subjects={subjects} />;
      
      case 'face-recognition':
        return <FaceRecognitionSystem />;
      
      case 'records':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Attendance Records</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Student</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Subject</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Method</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceRecords.map((record) => {
                    const student = myStudents.find(s => s.id === record.studentId);
                    const subject = subjects.find(s => s._id === record.subjectId);
                    return (
                      <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm text-gray-900">
                          {student ? student.name : 'Unknown Student'}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-500">
                          {subject ? `${subject.name} (${subject.code})` : 'Unknown Subject'}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-500">
                          {new Date(record.date).toLocaleDateString()}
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
                        <td className="py-3 px-4 text-sm text-gray-500 capitalize">{record.method}</td>
                        <td className="py-3 px-4 text-sm text-gray-500">
                          {new Date(record.timestamp).toLocaleTimeString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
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