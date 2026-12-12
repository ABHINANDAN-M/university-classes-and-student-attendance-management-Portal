import React, { useState } from 'react';
import { User } from '../../types/User';
import { Header } from './Header';
import { AdminDashboard } from './AdminDashboard';
import { TeacherDashboard } from './TeacherDashboard';
import { StudentDashboard } from './StudentDashboard';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderDashboard = () => {
    switch (user.role) {
      case 'admin':
        return <AdminDashboard user={user} activeTab={activeTab} setActiveTab={setActiveTab} />;
      case 'teacher':
        return <TeacherDashboard user={user} activeTab={activeTab} setActiveTab={setActiveTab} />;
      case 'student':
        return <StudentDashboard user={user} activeTab={activeTab} setActiveTab={setActiveTab} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} />
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {renderDashboard()}
      </main>
    </div>
  );
};