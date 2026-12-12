import React from 'react';
import { AttendanceRecord } from '../../types/User';
import { BarChart3 } from 'lucide-react';

interface AttendanceChartProps {
  attendanceRecords: AttendanceRecord[];
}

export const AttendanceChart: React.FC<AttendanceChartProps> = ({ attendanceRecords }) => {
  // Group attendance by date for the last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toISOString().split('T')[0];
  }).reverse();

  const chartData = last7Days.map(date => {
    const dayRecords = attendanceRecords.filter(r => r.date === date);
    return {
      date,
      present: dayRecords.filter(r => r.status === 'present').length,
      absent: dayRecords.filter(r => r.status === 'absent').length,
      late: dayRecords.filter(r => r.status === 'late').length,
    };
  });

  const maxValue = Math.max(...chartData.map(d => d.present + d.absent + d.late)) || 10;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Attendance Trends</h3>
        <BarChart3 className="w-5 h-5 text-gray-400" />
      </div>
      
      <div className="space-y-4">
        {chartData.map((data, index) => {
          const total = data.present + data.absent + data.late;
          const presentPercent = total > 0 ? (data.present / maxValue) * 100 : 0;
          const absentPercent = total > 0 ? (data.absent / maxValue) * 100 : 0;
          const latePercent = total > 0 ? (data.late / maxValue) * 100 : 0;
          
          return (
            <div key={data.date} className="flex items-center space-x-3">
              <div className="w-16 text-xs text-gray-500">
                {new Date(data.date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
              <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full flex">
                  <div 
                    className="bg-green-500 transition-all duration-500"
                    style={{ width: `${presentPercent}%` }}
                  ></div>
                  <div 
                    className="bg-red-500 transition-all duration-500"
                    style={{ width: `${absentPercent}%` }}
                  ></div>
                  <div 
                    className="bg-yellow-500 transition-all duration-500"
                    style={{ width: `${latePercent}%` }}
                  ></div>
                </div>
              </div>
              <div className="w-8 text-xs text-gray-500 text-right">
                {total}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-xs text-gray-600">Present</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="text-xs text-gray-600">Absent</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <span className="text-xs text-gray-600">Late</span>
        </div>
      </div>
    </div>
  );
};