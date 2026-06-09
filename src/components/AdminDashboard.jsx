import React, { useState } from 'react';
import { Users, BookOpen, Building, Calendar, Plus, BarChart3, Upload, Bell, Calendar as CalendarIcon } from 'lucide-react';
import { useTimetable } from '../contexts/TimetableContext';
import FacultyManagement from './admin/FacultyManagement';
import SubjectManagement from './admin/SubjectManagement';
import BranchManagement from './admin/BranchManagement';
import TimetableManagement from './admin/TimetableManagement';
import AnalyticsDashboard from './admin/AnalyticsDashboard';
import BulkOperations from './admin/BulkOperations';
import NotificationCenter from './admin/NotificationCenter';
import CalendarIntegration from './admin/CalendarIntegration';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const { faculties, subjects, branches, timetableEntries } = useTimetable();

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Calendar },
    { id: 'faculties', name: 'Faculties', icon: Users },
    { id: 'subjects', name: 'Subjects', icon: BookOpen },
    { id: 'branches', name: 'Branches', icon: Building },
    { id: 'timetable', name: 'Timetable', icon: Calendar },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
    { id: 'bulk-ops', name: 'Bulk Operations', icon: Upload },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'calendar', name: 'Calendar Integration', icon: CalendarIcon },
  ];

  const stats = [
    { name: 'Total Faculties', value: faculties.length, icon: Users, color: 'bg-blue-500' },
    { name: 'Total Subjects', value: subjects.length, icon: BookOpen, color: 'bg-green-500' },
    { name: 'Total Branches', value: branches.length, icon: Building, color: 'bg-purple-500' },
    { name: 'Timetable Entries', value: timetableEntries.length, icon: Calendar, color: 'bg-orange-500' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Dashboard Overview</h2>
            <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.name} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center">
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.name}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                  <button
                    onClick={() => setActiveTab('faculties')}
                    className="flex items-center space-x-2 p-4 bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Add Faculty</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('subjects')}
                    className="flex items-center space-x-2 p-4 bg-green-50 dark:bg-green-900/50 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-100 dark:hover:bg-green-800 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Add Subject</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('branches')}
                    className="flex items-center space-x-2 p-4 bg-purple-50 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-800 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Add Branch</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('timetable')}
                    className="flex items-center space-x-2 p-4 bg-orange-50 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-800 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Manage Schedule</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'faculties':
        return <FacultyManagement />;
      case 'subjects':
        return <SubjectManagement />;
      case 'branches':
        return <BranchManagement />;
      case 'timetable':
        return <TimetableManagement />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'bulk-ops':
        return <BulkOperations />;
      case 'notifications':
        return <NotificationCenter />;
      case 'calendar':
        return <CalendarIntegration />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your institution's timetable system</p>
        </div>
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-2 shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex space-x-2 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="transition-all duration-300">{renderContent()}</div>
      </div>
    </div>
  );
}

export default AdminDashboard;
