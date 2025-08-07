import React, { useState } from 'react';
import { User as UserIcon, Key, Download, History, Settings, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScanResult } from '../types';

const Profile: React.FC = () => {
  const { user, setUser, scans } = useApp();
  const [activeTab, setActiveTab] = useState<'profile' | 'scans' | 'settings'>('profile');

  // Mock user data for demo
  const mockUser = {
    id: '1',
    name: 'Dr. Sarah Okafor',
    email: 'sarah.okafor@example.com',
    apiKey: 'wf_sk_live_abc123xyz789',
    scans: []
  };

  const displayUser = user || mockUser;

  const mockScans: ScanResult[] = [
    {
      id: 'scan_1',
      status: 'success',
      location: 'Nairobi, Kenya',
      lat: -1.2921,
      lng: 36.8219,
      depth: '89m',
      probability: '85%',
      confidence: 'High',
      timestamp: '2025-01-15T10:30:00Z',
      country: 'Kenya'
    },
    {
      id: 'scan_2',
      status: 'success',
      location: 'Lagos, Nigeria',
      lat: 6.5244,
      lng: 3.3792,
      depth: '124m',
      probability: '72%',
      confidence: 'Medium',
      timestamp: '2025-01-14T15:45:00Z',
      country: 'Nigeria'
    },
    {
      id: 'scan_3',
      status: 'failed',
      location: 'Cairo, Egypt',
      lat: 30.0444,
      lng: 31.2357,
      depth: 'N/A',
      probability: '23%',
      confidence: 'Low',
      timestamp: '2025-01-13T09:15:00Z',
      country: 'Egypt'
    }
  ];

  const handleLogin = () => {
    setUser(mockUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const exportScans = () => {
    const dataStr = JSON.stringify(mockScans, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `wellfinder-scans-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl p-8 border border-slate-200 dark:border-slate-700 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <UserIcon className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Welcome to WellFinder AI
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Sign in to access your scan history, manage your account, and export reports.
          </p>
          
          <div className="space-y-4">
            <button
              onClick={handleLogin}
              className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-xl hover:from-blue-600 hover:to-teal-600 transition-colors shadow-lg shadow-blue-500/25"
            >
              <UserIcon className="w-5 h-5" />
              <span>Sign In with Demo Account</span>
            </button>
            
            <button className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Sign In with Google</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          User Profile
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Manage your account and view your scan history
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
          {[
            { key: 'profile', label: 'Profile', icon: UserIcon },
            { key: 'scans', label: 'Scan History', icon: History },
            { key: 'settings', label: 'Settings', icon: Settings }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
        {activeTab === 'profile' && (
          <div className="space-y-8">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
                <UserIcon className="w-12 h-12 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{displayUser.name}</h2>
                <p className="text-slate-600 dark:text-slate-400">{displayUser.email}</p>
                <p className="text-sm text-slate-500 dark:text-slate-500">Member since January 2025</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Account Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={displayUser.name}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={displayUser.email}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">API Access</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      API Key
                    </label>
                    <div className="flex">
                      <input
                        type="password"
                        value={displayUser.apiKey}
                        className="flex-1 px-4 py-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-l-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        readOnly
                      />
                      <button className="px-4 py-3 bg-slate-100 dark:bg-slate-700 border border-l-0 border-slate-300 dark:border-slate-600 rounded-r-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                        <Key className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                      </button>
                    </div>
                  </div>
                  <button className="w-full px-4 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors">
                    Generate New API Key
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'scans' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Scan History</h3>
              <button
                onClick={exportScans}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export Reports</span>
              </button>
            </div>

            <div className="space-y-4">
              {mockScans.map((scan) => (
                <div
                  key={scan.id}
                  className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        scan.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                      }`}></div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">{scan.location}</h4>
                    </div>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {new Date(scan.timestamp).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">Coordinates</p>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {scan.lat.toFixed(4)}, {scan.lng.toFixed(4)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">Probability</p>
                      <p className="font-medium text-slate-900 dark:text-white">{scan.probability}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">Depth</p>
                      <p className="font-medium text-slate-900 dark:text-white">{scan.depth}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">Confidence</p>
                      <p className="font-medium text-slate-900 dark:text-white">{scan.confidence}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-8">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Account Settings</h3>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                <div>
                  <h4 className="font-medium text-slate-900 dark:text-white">Email Notifications</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Receive updates about your scans</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                <div>
                  <h4 className="font-medium text-slate-900 dark:text-white">Auto-save Scans</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Automatically save all scan results</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;