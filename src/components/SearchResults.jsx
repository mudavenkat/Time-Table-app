import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, BookOpen, ArrowLeft, Building, Download } from 'lucide-react';
import { useTimetable } from '../contexts/TimetableContext';
import { exportToPDF } from '../utils/pdfExport';

function SearchResults() {
  const [searchParams] = useSearchParams();
  const {
    searchByBranchAndDay,
    searchByFacultyAndDay,
    branches,
    faculties,
    subjects,
    timeSlots
  } = useTimetable();

  const searchType = searchParams.get('type');
  const branchId = searchParams.get('branchId');
  const facultyId = searchParams.get('facultyId');
  const day = searchParams.get('day');

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (!day) return;

    setLoading(true);
    let searchResults = [];

    if (searchType === 'branch' && branchId) {
      searchResults = searchByBranchAndDay(branchId, day);
    } else if (searchType === 'faculty' && facultyId) {
      searchResults = searchByFacultyAndDay(facultyId, day);
    }

    const enrichedResults = searchResults.map(entry => {
      // Prefer populated objects coming from the API (entry.branchId may already be populated)
      const branch = (entry.branchId && entry.branchId.name) ? entry.branchId : branches.find(b => (b._id || b.id) === (entry.branchId?._id || entry.branchId?.id || entry.branchId));
      const faculty = (entry.facultyId && entry.facultyId.name) ? entry.facultyId : faculties.find(f => (f._id || f.id) === (entry.facultyId?._id || entry.facultyId?.id || entry.facultyId));
      const subject = (entry.subjectId && entry.subjectId.name) ? entry.subjectId : subjects.find(s => (s._id || s.id) === (entry.subjectId?._id || entry.subjectId?.id || entry.subjectId));
      const found = timeSlots.find(t => t.startTime === entry.timeSlot?.startTime && t.endTime === entry.timeSlot?.endTime);
      const timeSlot = found || (entry.timeSlot || { startTime: '', endTime: '', duration: 0 });

      return {
        ...entry,
        branch,
        faculty,
        subject,
        timeSlot
      };
    });

    enrichedResults.sort((a, b) => {
      const timeA = (a.timeSlot && a.timeSlot.startTime) ? a.timeSlot.startTime : (a.timeSlot?.startTime || '00:00');
      const timeB = (b.timeSlot && b.timeSlot.startTime) ? b.timeSlot.startTime : (b.timeSlot?.startTime || '00:00');
      return timeA.localeCompare(timeB);
    });

    setResults(enrichedResults);
    setLoading(false);
  }, [searchType, branchId, facultyId, day, branches, faculties, subjects, timeSlots]);

  const getTitle = () => {
    if (searchType === 'branch' && branchId) {
      const branch = branches.find(b => (b._id || b.id) === branchId);
      return `${branch?.name || 'Branch'} - ${day}`;
    } else if (searchType === 'faculty' && facultyId) {
      const faculty = faculties.find(f => (f._id || f.id) === facultyId);
      return `${faculty?.name || 'Faculty'} - ${day}`;
    }
    return 'Search Results';
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'lecture': return 'Lecture';
      case 'lab': return 'Lab';
      case 'tutorial': return 'Tutorial';
      default: return type;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'lecture': return 'bg-blue-100 text-blue-800';
      case 'lab': return 'bg-green-100 text-green-800';
      case 'tutorial': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleExportPDF = async () => {
    if (results.length === 0) return;

    setExporting(true);
    try {
      const filename = `${getTitle().replace(/\s+/g, '_').toLowerCase()}.pdf`;
      await exportToPDF('search-results', filename);
    } catch (error) {
      console.error('Failed to export PDF:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Searching timetables...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link
              to="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-200"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Search
            </Link>
            {results.length > 0 && (
              <button
                onClick={handleExportPDF}
                disabled={exporting}
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <Download className="h-4 w-4 mr-2" />
                {exporting ? 'Exporting...' : 'Export PDF'}
              </button>
            )}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{getTitle()}</h1>
          <p className="text-gray-600">
            {searchType === 'branch' ? 'Class timetable' : 'Faculty schedule'} for {day}
          </p>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-lg border border-gray-100">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Classes Found</h3>
            <p className="text-gray-600 mb-6">
              There are no scheduled classes for the selected {searchType} on {day}.
            </p>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Try Another Search
            </Link>
          </div>
        ) : (
          <div id="search-results" className="space-y-4">
            {results.map((result, index) => (
              <div
                key={result.id}
                className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-200"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Time and Type */}
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span>
                        {result.timeSlot?.startTime} - {result.timeSlot?.endTime}
                      </span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(result.type)}`}>
                      {getTypeLabel(result.type)}
                    </span>
                  </div>

                  {/* Subject and Room */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-5 w-5 text-green-600" />
                      <div>
                        <div className="font-semibold text-gray-900">
                          {result.subject?.name || 'Unknown Subject'}
                        </div>
                        <div className="text-sm text-gray-600">
                          {result.subject?.code} • {result.subject?.credits} credits
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-red-600" />
                      <span className="font-medium text-gray-900">{result.roomNumber}</span>
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchType === 'branch' && (
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-purple-600" />
                        <div>
                          <span className="text-sm text-gray-600">Faculty: </span>
                          <span className="font-medium text-gray-900">{result.faculty?.name}</span>
                        </div>
                      </div>
                    )}
                    
                    {searchType === 'faculty' && (
                      <div className="flex items-center space-x-2">
                        <Building className="h-4 w-4 text-indigo-600" />
                        <div>
                          <span className="text-sm text-gray-600">Branch: </span>
                          <span className="font-medium text-gray-900">{result.branch?.name}</span>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-orange-600" />
                      <div>
                        <span className="text-sm text-gray-600">Duration: </span>
                        <span className="font-medium text-gray-900">{result.timeSlot?.duration} minutes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchResults;