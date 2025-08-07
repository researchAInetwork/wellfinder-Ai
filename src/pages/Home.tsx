import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Scan, 
  Globe, 
  Activity, 
  TrendingUp, 
  MapPin, 
  Users,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatsCard from '../components/StatsCard';

const Home: React.FC = () => {
  const { dashboardStats } = useApp();

  const successStories = [
    {
      location: 'Turkana County, Kenya',
      depth: '89m',
      success: 'High',
      impact: '500 families'
    },
    {
      location: 'Sahel Region, Niger',
      depth: '124m',
      success: 'High',
      impact: '1,200 people'
    },
    {
      location: 'Eastern Cape, South Africa',
      depth: '76m',
      success: 'Medium',
      impact: '300 families'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-teal-600 to-blue-800 bg-clip-text text-transparent mb-4">
          AI-Powered Groundwater Detection
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8">
          Across Africa
        </h2>
        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-3xl mx-auto mb-8">
          Revolutionary satellite-based AI technology helping communities across Africa locate underground water sources with unprecedented accuracy and speed.
        </p>
        <Link
          to="/scan"
          className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-2xl hover:from-blue-600 hover:to-teal-600 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transform hover:scale-105"
        >
          <Scan className="w-6 h-6" />
          <span className="text-lg font-semibold">Start AI Scan</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatsCard
          title="Total Scans"
          value={dashboardStats.totalScans.toLocaleString()}
          icon={Scan}
          trend="+12% this month"
          trendUp={true}
        />
        <StatsCard
          title="Countries Covered"
          value={dashboardStats.countriesCovered.toString()}
          icon={Globe}
          trend="+2 new regions"
          trendUp={true}
        />
        <StatsCard
          title="System Uptime"
          value={dashboardStats.systemUptime}
          icon={Activity}
          trend="Excellent"
          trendUp={true}
        />
        <StatsCard
          title="Success Rate"
          value={dashboardStats.successRate}
          icon={TrendingUp}
          trend="+3.2% improvement"
          trendUp={true}
        />
      </div>

      {/* Success Stories Carousel */}
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-3 mb-6">
          <CheckCircle className="w-8 h-8 text-green-500" />
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Recent Success Stories</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {successStories.map((story, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <MapPin className="w-6 h-6 text-green-600 dark:text-green-400" />
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  story.success === 'High' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                }`}>
                  {story.success} Success
                </span>
              </div>
              
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">{story.location}</h4>
              
              <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <p>Drilling Depth: <span className="font-medium text-slate-900 dark:text-white">{story.depth}</span></p>
                <p>Impact: <span className="font-medium text-slate-900 dark:text-white">{story.impact}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl p-8 border border-slate-200 dark:border-slate-700 text-center hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">1. Select Location</h3>
          <p className="text-slate-600 dark:text-slate-400">
            Choose your scan area using GPS coordinates or interactive map selection across Africa.
          </p>
        </div>

        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl p-8 border border-slate-200 dark:border-slate-700 text-center hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300">
          <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">2. AI Analysis</h3>
          <p className="text-slate-600 dark:text-slate-400">
            Advanced satellite imagery and machine learning algorithms analyze geological patterns.
          </p>
        </div>

        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl p-8 border border-slate-200 dark:border-slate-700 text-center hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">3. Get Results</h3>
          <p className="text-slate-600 dark:text-slate-400">
            Receive detailed reports with water probability, drilling depth, and confidence levels.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;