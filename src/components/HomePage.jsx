import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Search, BookOpen, Clock, GraduationCap, Filter, Download } from 'lucide-react';
import { useTimetable } from '../contexts/TimetableContext';
import AdvancedSearch from './AdvancedSearch';

function HomePage() {
  const navigate = useNavigate();
  const { branches, faculties } = useTimetable();
  const [searchType, setSearchType] = useState('branch');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [selectedDay, setSelectedDay] = useState('');
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const handleSearch = () => {
    if (searchType === 'branch' && selectedBranch && selectedDay) {
      navigate(`/search?type=branch&branchId=${selectedBranch}&day=${selectedDay}`);
    } else if (searchType === 'faculty' && selectedFaculty && selectedDay) {
      navigate(`/search?type=faculty&facultyId=${selectedFaculty}&day=${selectedDay}`);
    }
  };

  const isSearchValid = searchType === 'branch' 
    ? selectedBranch && selectedDay 
    : selectedFaculty && selectedDay;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-indigo-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Find Your{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Timetable
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Quickly search for class schedules by branch or faculty. Get instant access to complete timetables, 
              room information, and faculty details in one place.
            </p>

            {/* Search Type Toggle */}
            <div className="flex justify-center mb-8">
              <div className="bg-white/50 backdrop-blur-sm p-2 rounded-xl border border-gray-200 shadow-lg">
                <button
                  onClick={() => setSearchType('branch')}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    searchType === 'branch'
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <GraduationCap className="h-5 w-5" />
                  <span>Search by Branch & Day</span>
                </button>
                <button
                  onClick={() => setSearchType('faculty')}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    searchType === 'faculty'
                      ? 'bg-purple-500 text-white shadow-lg'
                      : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  <Users className="h-5 w-5" />
                  <span>Search by Faculty & Day</span>
                </button>
                <button
                  onClick={() => setShowAdvancedSearch(true)}
                  className="flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 text-gray-600 hover:text-green-600 hover:bg-green-50"
                >
                  <Filter className="h-5 w-5" />
                  <span>Advanced Search</span>
                </button>
              </div>
            </div>

            {/* Search Form */}
            <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-200">
              <div className="grid gap-6 md:grid-cols-3">
                {/* Branch/Faculty Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {searchType === 'branch' ? 'Select Branch' : 'Select Faculty'}
                  </label>
                  <select
                    value={searchType === 'branch' ? selectedBranch : selectedFaculty}
                    onChange={(e) => {
                      if (searchType === 'branch') {
                        setSelectedBranch(e.target.value);
                      } else {
                        setSelectedFaculty(e.target.value);
                      }
                    }}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    <option value="">
                      Choose {searchType === 'branch' ? 'a branch' : 'a faculty member'}
                    </option>
                    {searchType === 'branch'
                      ? branches.map((branch) => (
                          <option key={branch._id || branch.id} value={branch._id || branch.id}>
                            {branch.name}
                          </option>
                        ))
                      : faculties.map((faculty) => (
                          <option key={faculty._id || faculty.id} value={faculty._id || faculty.id}>
                            {faculty.name}
                          </option>
                        ))
                    }
                  </select>
                </div>

                {/* Day Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Day
                  </label>
                  <select
                    value={selectedDay}
                    onChange={(e) => setSelectedDay(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    <option value="">Choose a day</option>
                    {days.map((day) => (
                      <option key={day} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Search Button */}
                <div className="flex items-end">
                  <button
                    onClick={handleSearch}
                    disabled={!isSearchValid}
                    className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-none"
                  >
                    <Search className="h-5 w-5" />
                    <span>Search Timetable</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Our Timetable Finder?
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-200">
                <Search className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quick Search</h3>
              <p className="text-gray-600">
                Find timetables instantly with our powerful search functionality. 
                No more browsing through endless documents.
              </p>
            </div>
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-200">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Complete Information</h3>
              <p className="text-gray-600">
                Get detailed information including subjects, timings, faculty details, 
                and room numbers all in one place.
              </p>
            </div>
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-200">
                <Download className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">PDF Export</h3>
              <p className="text-gray-600">
                Export your search results as PDF documents for offline access and sharing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <div className="grid gap-8 md:grid-cols-4 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">{branches.length}+</div>
                <div className="text-blue-100">Branches</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">{faculties.length}+</div>
                <div className="text-blue-100">Faculty Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">6</div>
                <div className="text-blue-100">Days Coverage</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">PDF</div>
                <div className="text-blue-100">Export Ready</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Search Modal */}
      <AdvancedSearch
        isOpen={showAdvancedSearch}
        onClose={() => setShowAdvancedSearch(false)}
      />
    </div>
  );
}

export default HomePage;
