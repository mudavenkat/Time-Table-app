import React, { useState } from 'react';
import { Calendar, Download, Upload, Settings, Check, AlertCircle } from 'lucide-react';

function CalendarIntegration() {
  const [connectedCalendars, setConnectedCalendars] = useState([
    {
      id: 1,
      name: 'Google Calendar',
      connected: true,
      lastSync: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      eventsSynced: 45
    },
    {
      id: 2,
      name: 'Outlook Calendar',
      connected: false,
      lastSync: null,
      eventsSynced: 0
    },
    {
      id: 3,
      name: 'Apple Calendar',
      connected: false,
      lastSync: null,
      eventsSynced: 0
    }
  ]);

  const [syncSettings, setSyncSettings] = useState({
    autoSync: true,
    syncInterval: 15, // minutes
    syncDirection: 'both', // both, to-calendar, from-calendar
    includeHolidays: true,
    includeExams: true,
    includeEvents: true
  });

  const [syncStatus, setSyncStatus] = useState({
    isSyncing: false,
    lastSyncResult: null,
    nextSyncTime: new Date(Date.now() + 1000 * 60 * 15) // 15 minutes from now
  });

  const connectCalendar = (calendarId) => {
    setConnectedCalendars(prev =>
      prev.map(cal =>
        cal.id === calendarId ? { ...cal, connected: true, lastSync: new Date() } : cal
      )
    );
  };

  const disconnectCalendar = (calendarId) => {
    setConnectedCalendars(prev =>
      prev.map(cal =>
        cal.id === calendarId ? { ...cal, connected: false, lastSync: null, eventsSynced: 0 } : cal
      )
    );
  };

  const handleSync = () => {
    setSyncStatus(prev => ({ ...prev, isSyncing: true }));

    // Simulate sync process
    setTimeout(() => {
      setSyncStatus({
        isSyncing: false,
        lastSyncResult: {
          success: true,
          syncedEvents: 12,
          errors: 0
        },
        nextSyncTime: new Date(Date.now() + 1000 * 60 * syncSettings.syncInterval)
      });

      // Update last sync time for connected calendars
      setConnectedCalendars(prev =>
        prev.map(cal =>
          cal.connected ? { ...cal, lastSync: new Date(), eventsSynced: cal.eventsSynced + 12 } : cal
        )
      );
    }, 3000);
  };

  const exportToCalendar = () => {
    // Mock export functionality
    const data = {
      events: [
        {
          title: 'Computer Science Lecture',
          start: '2024-01-15T09:00:00',
          end: '2024-01-15T10:30:00',
          location: 'Room 101'
        }
      ]
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'timetable-events.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatTime = (date) => {
    if (!date) return 'Never';
    return date.toLocaleString();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Calendar Integration</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleSync}
            disabled={syncStatus.isSyncing || !connectedCalendars.some(cal => cal.connected)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {syncStatus.isSyncing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Syncing...</span>
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                <span>Sync Now</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sync Status */}
      {syncStatus.lastSyncResult && (
        <div className={`p-4 rounded-lg ${syncStatus.lastSyncResult.success ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'}`}>
          <div className="flex items-center space-x-2">
            {syncStatus.lastSyncResult.success ? (
              <Check className="h-5 w-5 text-green-500" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-500" />
            )}
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">
                {syncStatus.lastSyncResult.success ? 'Sync Completed' : 'Sync Failed'}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {syncStatus.lastSyncResult.success
                  ? `Successfully synced ${syncStatus.lastSyncResult.syncedEvents} events`
                  : 'An error occurred during sync. Please try again.'
                }
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Connected Calendars */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Connected Calendars</h3>
          <div className="space-y-4">
            {connectedCalendars.map((calendar) => (
              <div key={calendar.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-8 w-8 text-blue-600" />
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{calendar.name}</h4>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {calendar.connected ? (
                        <span className="text-green-600 dark:text-green-400">Connected</span>
                      ) : (
                        <span className="text-gray-500">Not connected</span>
                      )}
                      {calendar.lastSync && (
                        <span className="ml-2">• Last sync: {formatTime(calendar.lastSync)}</span>
                      )}
                      {calendar.eventsSynced > 0 && (
                        <span className="ml-2">• {calendar.eventsSynced} events synced</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {calendar.connected ? (
                    <button
                      onClick={() => disconnectCalendar(calendar.id)}
                      className="px-3 py-1 text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors duration-200"
                    >
                      Disconnect
                    </button>
                  ) : (
                    <button
                      onClick={() => connectCalendar(calendar.id)}
                      className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200"
                    >
                      Connect
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sync Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Settings className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Sync Settings</h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sync Direction
                </label>
                <select
                  value={syncSettings.syncDirection}
                  onChange={(e) => setSyncSettings(prev => ({ ...prev, syncDirection: e.target.value }))}
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="both">Bidirectional (Both ways)</option>
                  <option value="to-calendar">To Calendar Only</option>
                  <option value="from-calendar">From Calendar Only</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sync Interval (minutes)
                </label>
                <select
                  value={syncSettings.syncInterval}
                  onChange={(e) => setSyncSettings(prev => ({ ...prev, syncInterval: parseInt(e.target.value) }))}
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                  <option value={5}>5 minutes</option>
                  <option value={15}>15 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={60}>1 hour</option>
                  <option value={240}>4 hours</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Auto Sync</label>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Automatically sync at regular intervals</p>
                </div>
                <button
                  onClick={() => setSyncSettings(prev => ({ ...prev, autoSync: !prev.autoSync }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                    syncSettings.autoSync ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      syncSettings.autoSync ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Include Holidays</span>
                  <input
                    type="checkbox"
                    checked={syncSettings.includeHolidays}
                    onChange={(e) => setSyncSettings(prev => ({ ...prev, includeHolidays: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Include Exams</span>
                  <input
                    type="checkbox"
                    checked={syncSettings.includeExams}
                    onChange={(e) => setSyncSettings(prev => ({ ...prev, includeExams: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Include Events</span>
                  <input
                    type="checkbox"
                    checked={syncSettings.includeEvents}
                    onChange={(e) => setSyncSettings(prev => ({ ...prev, includeEvents: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Download className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Export Options</h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Export to Calendar</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Export timetable events to a calendar-compatible format
              </p>
              <button
                onClick={exportToCalendar}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
              >
                <Download className="h-4 w-4" />
                <span>Export Events</span>
              </button>
            </div>

            <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Calendar Feed</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Generate an iCal feed URL for external calendar applications
              </p>
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
                <Calendar className="h-4 w-4" />
                <span>Generate Feed</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Next Sync Info */}
      {syncSettings.autoSync && syncStatus.nextSyncTime && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            <div>
              <h4 className="font-medium text-blue-900 dark:text-blue-100">Next Auto Sync</h4>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Scheduled for {formatTime(syncStatus.nextSyncTime)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CalendarIntegration;
