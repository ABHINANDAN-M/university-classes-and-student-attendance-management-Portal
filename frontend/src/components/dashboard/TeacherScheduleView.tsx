import React, { useEffect, useState } from 'react';
import { ClassSchedule, Batch, Subject } from '../../types/User';
import { Calendar, Clock, MapPin, BookOpen } from 'lucide-react';

interface TeacherScheduleViewProps {
  schedules: ClassSchedule[];
  batches: Batch[];
  subjects: Subject[];
}

export const TeacherScheduleView: React.FC<TeacherScheduleViewProps> = (props) => {
  const [schedules, setSchedules] = useState<ClassSchedule[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  useEffect(() => {
  const fetchData = async () => {
    try {
      const teacherId = localStorage.getItem("userId");

      const [scheduleRes, batchRes, subjectRes] = await Promise.all([
        fetch(`http://localhost:5000/api/schedules/teacher/${teacherId}`),
        fetch("http://localhost:5000/api/batches"),
        fetch("http://localhost:5000/api/subjects"),
      ]);

      const schedules = await scheduleRes.json();
      const batches = await batchRes.json();
      const subjects = await subjectRes.json();

      setSchedules(schedules);
      setBatches(batches);
      setSubjects(subjects);
    } catch (error) {
      console.error("Error fetching teacher data:", error);
    }
  };

  fetchData();
}, []);

  const getScheduleDetails = (schedule: ClassSchedule) => {
    const subject = subjects.find(s => s._id === schedule.subjectId);
    const batch = batches.find(b => b._id === schedule.batchId);
    return { subject, batch };
  };

  const getSchedulesForDay = (day: string) => {
    return schedules
      .filter(schedule => schedule.dayOfWeek === day)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const getCurrentDaySchedules = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return getSchedulesForDay(today);
  };

  const getNextClass = () => {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5); // HH:MM format
    const today = now.toLocaleDateString('en-US', { weekday: 'long' });
    
    const todaySchedules = getSchedulesForDay(today);
    return todaySchedules.find(schedule => schedule.startTime > currentTime);
  };

  const nextClass = getNextClass();
  const todaySchedules = getCurrentDaySchedules();

  return (
    <div className="space-y-6">
      {/* Today's Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <span>Next Class</span>
          </h3>
          {nextClass ? (
            <div className="space-y-3">
              {(() => {
                const { subject, batch } = getScheduleDetails(nextClass);
                return (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-blue-900">
                        {subject ? subject.name : 'Unknown Subject'}
                      </h4>
                      <span className="text-sm text-blue-700">
                        {nextClass.startTime} - {nextClass.endTime}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-blue-800">
                      <div className="flex items-center space-x-2">
                        <BookOpen className="w-4 h-4" />
                        <span>{batch ? `${batch.name} (${batch.program})` : 'Unknown Batch'}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{nextClass.room}</span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No more classes today</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-green-600" />
            <span>Today's Schedule</span>
          </h3>
          <div className="space-y-3">
            {todaySchedules.length > 0 ? (
              todaySchedules.map((schedule) => {
                const { subject, batch } = getScheduleDetails(schedule);
                const now = new Date();
                const currentTime = now.toTimeString().slice(0, 5);
                const isCurrentClass = currentTime >= schedule.startTime && currentTime <= schedule.endTime;
                const isPastClass = currentTime > schedule.endTime;
                
                return (
                  <div
                    key={schedule._id}
                    className={`p-3 rounded-lg border ${
                      isCurrentClass 
                        ? 'bg-green-50 border-green-200' 
                        : isPastClass 
                        ? 'bg-gray-50 border-gray-200 opacity-60' 
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900">
                        {subject ? subject.name : 'Unknown Subject'}
                      </span>
                      <span className="text-sm text-gray-500">
                        {schedule.startTime} - {schedule.endTime}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {batch ? `${batch.name} (${batch.program})` : 'Unknown Batch'} • {schedule.room}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No classes scheduled for today</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Weekly Schedule</h3>
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4">
          {daysOfWeek.map((day) => {
            const daySchedules = getSchedulesForDay(day);
            const isToday = new Date().toLocaleDateString('en-US', { weekday: 'long' }) === day;
            
            return (
              <div key={day} className={`border rounded-lg p-4 ${isToday ? 'border-blue-300 bg-blue-50' : 'border-gray-200'}`}>
                <h4 className={`font-medium mb-3 ${isToday ? 'text-blue-900' : 'text-gray-900'}`}>
                  {day}
                </h4>
                <div className="space-y-2">
                  {daySchedules.length > 0 ? (
                    daySchedules.map((schedule) => {
                      const { subject, batch } = getScheduleDetails(schedule);
                      return (
                        <div
                          key={schedule._id}
                          className="bg-white rounded p-2 border border-gray-100 text-xs"
                        >
                          <div className="font-medium text-gray-900 mb-1">
                            {schedule.startTime} - {schedule.endTime}
                          </div>
                          <div className="text-gray-600 mb-1">
                            {subject ? subject.name : 'Unknown'}
                          </div>
                          <div className="text-gray-500">
                            {batch ? batch.name : 'Unknown'} • {schedule.room}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-gray-400 text-xs text-center py-4">
                      No classes
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Schedule Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Classes/Week</p>
              <p className="text-2xl font-bold text-gray-900">{schedules.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Subjects Teaching</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(schedules.map(s => s.subjectId)).size}
              </p>
            </div>
            <BookOpen className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Batches Teaching</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(schedules.map(s => s.batchId)).size}
              </p>
            </div>
            <BookOpen className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>
    </div>
  );
};