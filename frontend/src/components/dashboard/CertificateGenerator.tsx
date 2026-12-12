import React, { useRef } from 'react';
import { User } from '../../types/User';
import { Award, Download, Star, Trophy } from 'lucide-react';

interface CertificateGeneratorProps {
  user: User;
  attendanceRate: number;
  totalClasses: number;
}

export const CertificateGenerator: React.FC<CertificateGeneratorProps> = ({ user, attendanceRate, totalClasses }) => {
  const certificateRef = useRef<HTMLDivElement>(null);

  const getCertificateType = () => {
    if (attendanceRate === 100) return 'premium';
    if (attendanceRate >= 90) return 'standard';
    return 'none';
  };

  const getCertificateTitle = () => {
    if (attendanceRate === 100) return 'Premium Attendance Certificate';
    if (attendanceRate >= 90) return 'Excellence in Attendance Certificate';
    return '';
  };

  const getCertificateDescription = () => {
    if (attendanceRate === 100) return 'Perfect Attendance Achievement';
    if (attendanceRate >= 90) return 'Outstanding Attendance Performance';
    return '';
  };

  const downloadCertificate = () => {
    if (certificateRef.current) {
      // Create a new window for printing
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Certificate - ${user.name}</title>
              <style>
                body { 
                  margin: 0; 
                  padding: 20px; 
                  font-family: 'Georgia', serif;
                  background: white;
                }
                .certificate {
                  width: 800px;
                  height: 600px;
                  margin: 0 auto;
                  padding: 40px;
                  border: 8px solid #3B82F6;
                  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
                  text-align: center;
                  position: relative;
                }
                .certificate::before {
                  content: '';
                  position: absolute;
                  top: 20px;
                  left: 20px;
                  right: 20px;
                  bottom: 20px;
                  border: 2px solid #14B8A6;
                }
                .header { color: #1e40af; margin-bottom: 30px; }
                .title { font-size: 36px; font-weight: bold; margin: 20px 0; color: #1e40af; }
                .subtitle { font-size: 18px; color: #059669; margin-bottom: 30px; }
                .student-name { font-size: 32px; font-weight: bold; color: #dc2626; margin: 20px 0; text-decoration: underline; }
                .description { font-size: 16px; margin: 20px 0; line-height: 1.6; }
                .stats { font-size: 18px; font-weight: bold; color: #7c3aed; margin: 20px 0; }
                .footer { margin-top: 40px; font-size: 14px; color: #6b7280; }
                .seal { position: absolute; bottom: 40px; right: 40px; width: 80px; height: 80px; border-radius: 50%; background: #3B82F6; color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; }
                @media print {
                  body { margin: 0; padding: 0; }
                  .certificate { margin: 0; }
                }
              </style>
            </head>
            <body>
              <div class="certificate">
                <div class="header">
                  <h1>AttendanceHub</h1>
                  <p>Student Management System</p>
                </div>
                
                <div class="title">${getCertificateTitle()}</div>
                <div class="subtitle">${getCertificateDescription()}</div>
                
                <p class="description">This is to certify that</p>
                <div class="student-name">${user.name}</div>
                <p class="description">has demonstrated exceptional commitment to academic attendance</p>
                
                <div class="stats">
                  Attendance Rate: ${attendanceRate}%<br>
                  Total Classes Attended: ${Math.round((attendanceRate / 100) * totalClasses)} out of ${totalClasses}
                </div>
                
                <p class="description">
                  This certificate recognizes outstanding dedication to academic excellence
                  and consistent class participation throughout the academic period.
                </p>
                
                <div class="footer">
                  <p>Issued on: ${new Date().toLocaleDateString()}</p>
                  <p>Certificate ID: CERT-${user.id}-${Date.now()}</p>
                </div>
                
                <div class="seal">
                  ${attendanceRate === 100 ? '★' : '✓'}
                </div>
              </div>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  const certificateType = getCertificateType();

  if (certificateType === 'none') {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Certificate Not Available</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            You need at least 90% attendance to earn a certificate. Your current attendance is {attendanceRate}%.
          </p>
          <div className="bg-blue-50 rounded-lg p-4 max-w-md mx-auto">
            <h4 className="font-semibold text-blue-900 mb-2">Certificate Requirements:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• 90-99% attendance: Excellence Certificate</li>
              <li>• 100% attendance: Premium Certificate</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Certificate Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Your Certificate</h3>
          <button
            onClick={downloadCertificate}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Certificate</span>
          </button>
        </div>

        {/* Certificate Design */}
        <div 
          ref={certificateRef}
          className="w-full max-w-4xl mx-auto bg-gradient-to-br from-blue-50 to-teal-50 border-8 border-blue-600 rounded-lg p-8 text-center relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-4 left-4 w-16 h-16 border-4 border-teal-400 rounded-full opacity-20"></div>
          <div className="absolute top-4 right-4 w-16 h-16 border-4 border-blue-400 rounded-full opacity-20"></div>
          <div className="absolute bottom-4 left-4 w-12 h-12 border-4 border-orange-400 rounded-full opacity-20"></div>
          <div className="absolute bottom-4 right-4 w-12 h-12 border-4 border-green-400 rounded-full opacity-20"></div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">AttendanceHub</h1>
            <p className="text-blue-700">Student Management System</p>
          </div>

          {/* Certificate Icon */}
          <div className="mb-6">
            {certificateType === 'premium' ? (
              <Trophy className="w-16 h-16 text-yellow-500 mx-auto" />
            ) : (
              <Star className="w-16 h-16 text-blue-500 mx-auto" />
            )}
          </div>

          {/* Title */}
          <h2 className="text-4xl font-bold text-blue-900 mb-4">{getCertificateTitle()}</h2>
          <p className="text-xl text-teal-700 mb-8">{getCertificateDescription()}</p>

          {/* Student Info */}
          <p className="text-lg text-gray-700 mb-2">This is to certify that</p>
          <h3 className="text-3xl font-bold text-red-600 mb-2 underline">{user.name}</h3>
          <p className="text-lg text-gray-700 mb-8">has demonstrated exceptional commitment to academic attendance</p>

          {/* Stats */}
          <div className="bg-white bg-opacity-50 rounded-lg p-6 mb-8 inline-block">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-purple-600">{attendanceRate}%</p>
                <p className="text-sm text-gray-600">Attendance Rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{Math.round((attendanceRate / 100) * totalClasses)}/{totalClasses}</p>
                <p className="text-sm text-gray-600">Classes Attended</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            This certificate recognizes outstanding dedication to academic excellence and consistent class participation throughout the academic period.
          </p>

          {/* Footer */}
          <div className="text-sm text-gray-600">
            <p>Issued on: {new Date().toLocaleDateString()}</p>
            <p>Certificate ID: CERT-{user.id}-{Date.now()}</p>
          </div>

          {/* Seal */}
          <div className="absolute bottom-8 right-8 w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {certificateType === 'premium' ? '★' : '✓'}
          </div>
        </div>
      </div>

      {/* Achievement Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Certificate Type</p>
              <p className="text-lg font-bold text-gray-900 capitalize">{certificateType}</p>
            </div>
            <Award className={`w-8 h-8 ${certificateType === 'premium' ? 'text-yellow-500' : 'text-blue-500'}`} />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Achievement Level</p>
              <p className="text-lg font-bold text-gray-900">
                {certificateType === 'premium' ? 'Perfect' : 'Excellent'}
              </p>
            </div>
            <Trophy className={`w-8 h-8 ${certificateType === 'premium' ? 'text-yellow-500' : 'text-blue-500'}`} />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Classes Missed</p>
              <p className="text-lg font-bold text-gray-900">
                {totalClasses - Math.round((attendanceRate / 100) * totalClasses)}
              </p>
            </div>
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
        </div>
      </div>
    </div>
  );
};