import React, { useState, useEffect } from 'react';
import { BarChart3, Users, BookOpen, Building, Calendar, TrendingUp, Clock, Activity, Database } from 'lucide-react';

function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalSearches: 0,
    popularBranches: [],
    popularFaculties: [],
    peakHours: [],
    searchTrends: []
  });

  const [isLoading, setIsLoading] = useState(true);

  // TODO: Implement API call to fetch real analytics data
  useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    // Fetch analytics data from backend API
    // const fetchAnalytics = async () => {
    //   try {
    //     const response = await fetch('/api/analytics');
    //     const data = await response.json();
    //     setAnalytics(data);
    //     setIsLoading(false);
    //   } catch (error) {
    //     console.error('Failed to fetch analytics:', error);
    //     setIsLoading(false);
    //   }
    // };
    // fetchAnalytics();

    return () => clearTimeout(timer);
  }, []);

  const stats = [
    {
      name: 'Total Users',
      value: analytics.totalUsers.toLocaleString(),
      icon: Users,
      color: 'bg-blue-500',
      change: '+0%'
    },
    {
      name: 'Total Searches',
      value: analytics.totalSearches.toLocaleString(),
      icon: Activity,
      color: 'bg-green-500',
      change: '+0%'
    },
    {
      name: 'Active Sessions',
      value: '0',
      icon: TrendingUp,
      color: 'bg-purple-500',
      change: '+0%'
    },
    {
      name: 'Avg. Response Time',
      value: '0.0s',
      icon: Clock,
      color: 'bg-orange-500',
      change: '0%'
    }
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Loading...
          </div>
        </div>

        {/* Loading skeleton */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="animate-pulse">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
                    <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
                  </div>
                  <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="animate-pulse">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-32"></div>
                </div>
                <div className="space-y-4">
                  {[...Array(4)].map((_, j) => (
                    <div key={j} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
                      </div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Popular Branches */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-2 mb-4">
            <Building className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Popular Branches</h3>
          </div>
          {analytics.popularBranches.length === 0 ? (
            <div className="text-center py-8">
              <Database className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">No data available</p>
            </div>
          ) : (
            <div className="space-y-4">
              {analytics.popularBranches.map((branch, index) => (
                <div key={branch.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400">#{index + 1}</span>
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white">{branch.name}</span>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{branch.searches} searches</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Popular Faculty */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="h-5 w-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Popular Faculty</h3>
          </div>
          {analytics.popularFaculties.length === 0 ? (
            <div className="text-center py-8">
              <Database className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">No data available</p>
            </div>
          ) : (
            <div className="space-y-4">
              {analytics.popularFaculties.map((faculty, index) => (
                <div key={faculty.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-medium text-green-600 dark:text-green-400">#{index + 1}</span>
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white">{faculty.name}</span>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{faculty.searches} searches</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Peak Hours */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Peak Hours</h3>
          </div>
          {analytics.peakHours.length === 0 ? (
            <div className="text-center py-8">
              <Database className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">No data available</p>
            </div>
          ) : (
            <div className="space-y-4">
              {analytics.peakHours.map((hour, index) => (
                <div key={hour.hour} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-medium text-purple-600 dark:text-purple-400">{index + 1}</span>
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white">{hour.hour}</span>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{hour.searches} searches</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Search Trends */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="h-5 w-5 text-orange-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Search Trends</h3>
          </div>
          {analytics.searchTrends.length === 0 ? (
            <div className="text-center py-8">
              <Database className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">No data available</p>
            </div>
          ) : (
            <div className="space-y-4">
              {analytics.searchTrends.map((trend) => (
                <div key={trend.date} className="flex items-center justify-between">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {new Date(trend.date).toLocaleDateString()}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: `${(trend.searches / 70) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 w-8">{trend.searches}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Additional Analytics */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Performance</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">0.0%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">0.0s</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Avg Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">0.0MB</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Data Processed</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
