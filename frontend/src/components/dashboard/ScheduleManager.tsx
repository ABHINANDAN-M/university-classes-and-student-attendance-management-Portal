import React, { useState, useEffect } from 'react';
import { ClassSchedule, Batch, Subject, User } from '../../types/User';
import { Clock, Plus, Edit, Trash2, Save, X, Calendar } from 'lucide-react';

export const ScheduleManager: React.FC = () => {
  const [schedules, setSchedules] = useState<ClassSchedule[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [teachers, setTeachers] = useState<User[]>([]);
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<ClassSchedule | null>(null);

  const [scheduleForm, setScheduleForm] = useState({
    subjectId: '',
    teacherId: '',
    batchId: '',
    dayOfWeek: '',
    startTime: '',
    endTime: '',
    room: '',
  });

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00','21:00','24:00'
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [scheduleRes, batchRes, subjectRes, userRes] = await Promise.all([
      fetch('http://localhost:5000/api/schedules'),
      fetch('http://localhost:5000/api/batches'),
      fetch('http://localhost:5000/api/subjects'),
      fetch('http://localhost:5000/api/users'),
      
    ]);

    const scheduleData = await scheduleRes.json();
    const batchData = await batchRes.json();
    const subjectData = await subjectRes.json();
    const userData = await userRes.json();

    setSchedules(scheduleData);
    setBatches(batchData);
    setSubjects(subjectData);
    setTeachers(userData.filter((u: User) => u.role === 'teacher'));
  };

  const handleAddSchedule = async () => {
    if (!scheduleForm.subjectId || !scheduleForm.teacherId || !scheduleForm.batchId || 
        !scheduleForm.dayOfWeek || !scheduleForm.startTime || !scheduleForm.endTime) {
      return;
    }

    await fetch('http://localhost:5000/api/schedules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(scheduleForm),
    });

    fetchData();
    setShowAddSchedule(false);
    setScheduleForm({
      subjectId: '',
      teacherId: '',
      batchId: '',
      dayOfWeek: '',
      startTime: '',
      endTime: '',
      room: '',
    });
  };

  // ✅ UPDATE
  const handleUpdateSchedule = async () => {
    if (!editingSchedule) return;

    await fetch(`http://localhost:5000/api/schedules/${editingSchedule._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(scheduleForm),
    });

    fetchData();
    setEditingSchedule(null);
  };

  // ✅ DELETE
  const handleDeleteSchedule = async (_id: string) => {
    if (!window.confirm('Are you sure you want to delete this schedule?')) return;

    await fetch(`http://localhost:5000/api/schedules/${_id}`, {
      method: 'DELETE',
    });

    fetchData();
  };

  const getSubjectsByBatch = (batchId: string) => {
    return subjects.filter(subject => subject.batchId === batchId);
  };

  const handleEditSchedule = (schedule: ClassSchedule) => {
    setEditingSchedule(schedule);
    setScheduleForm({
      subjectId: schedule.subjectId,
      teacherId: schedule.teacherId,
      batchId: schedule.batchId,
      dayOfWeek: schedule.dayOfWeek,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      room: schedule.room,
    });
  };

  const getScheduleDetails = (schedule: ClassSchedule) => {
    const subject = subjects.find(s => s._id === schedule.subjectId);
    const teacher = teachers.find(t => t._id === schedule.teacherId);
    const batch = batches.find(b => b._id === schedule.batchId);
    return { subject, teacher, batch };
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
            <Clock className="w-6 h-6 text-blue-600" />
            <span>Class Schedule Management</span>
          </h3>
          <button
            onClick={() => setShowAddSchedule(true)}
            disabled={!batches.length || !subjects.length || !teachers.length}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Schedule</span>
          </button>
        </div>

        {(batches.length === 0 || subjects.length === 0 || teachers.length === 0) && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800">
              Please ensure you have created batches, subjects, and teachers before adding schedules.
            </p>
          </div>
        )}

        {/* Add/Edit Schedule Form */}
        {(showAddSchedule || editingSchedule) && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h4 className="font-medium text-gray-900 mb-4">
              {editingSchedule ? 'Edit Schedule' : 'Add New Schedule'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Batch</label>
                <select
                  value={scheduleForm.batchId}
                  onChange={(e) => {
                    setScheduleForm({ ...scheduleForm, batchId: e.target.value, subjectId: '' });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Batch</option>
                  {batches.map(batch => (
                    <option key={batch._id} value={batch._id}>
                      {batch.name} ({batch.program})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <select
                  value={scheduleForm.subjectId}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, subjectId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  disabled={!scheduleForm.batchId}
                >
                  <option value="">Select Subject</option>
                  {getSubjectsByBatch(scheduleForm.batchId).map(subject => (
                    <option key={subject._id} value={subject._id}>
                      {subject.name} ({subject.code})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teacher</label>
                <select
                  value={scheduleForm.teacherId}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, teacherId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Teacher</option>
                  {teachers.map(teacher => (
                    <option key={teacher._id} value={teacher._id}>
                      {teacher.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Day</label>
                <select
                  value={scheduleForm.dayOfWeek}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, dayOfWeek: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Day</option>
                  {daysOfWeek.map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                <select
                  value={scheduleForm.startTime}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, startTime: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Start Time</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                <select
                  value={scheduleForm.endTime}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, endTime: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select End Time</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 lg:col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">Room</label>
                <input
                  type="text"
                  value={scheduleForm.room}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, room: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Room 101, Lab A"
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-4">
              <button
                onClick={editingSchedule ? handleUpdateSchedule : handleAddSchedule}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{editingSchedule ? 'Update' : 'Save'}</span>
              </button>
              <button
                onClick={() => {
                  setShowAddSchedule(false);
                  setEditingSchedule(null);
                  setScheduleForm({
                    subjectId: '',
                    teacherId: '',
                    batchId: '',
                    dayOfWeek: '',
                    startTime: '',
                    endTime: '',
                    room: '',
                  });
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* Schedules List */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-500">Subject</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Teacher</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Batch</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Day</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Time</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Room</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((schedule) => {
                const { subject, teacher, batch } = getScheduleDetails(schedule);
                return (
                  <tr key={schedule._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">
                      {subject ? `${subject.name} (${subject.code})` : 'Unknown Subject'}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {teacher ? teacher.name : 'Unknown Teacher'}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {batch ? `${batch.name} (${batch.program})` : 'Unknown Batch'}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{schedule.dayOfWeek}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {schedule.startTime} - {schedule.endTime}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{schedule.room}</td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditSchedule(schedule)}
                          className="p-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteSchedule(schedule._id)}
                          className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {schedules.length === 0 && (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No schedules created yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};



