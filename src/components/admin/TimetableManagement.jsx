import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, Calendar, Clock, MapPin, User, BookOpen, Building } from 'lucide-react';
import { useTimetable } from '../../contexts/TimetableContext';

function TimetableManagement() {
  const {
    timetableEntries,
    addTimetableEntry,
    updateTimetableEntry,
    deleteTimetableEntry,
    faculties,
    subjects,
    branches,
    timeSlots,
  } = useTimetable();
  const { deleteAllTimetableEntries } = useTimetable();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDay, setFilterDay] = useState('');
  const [filterBranch, setFilterBranch] = useState('');
  const [conflictModal, setConflictModal] = useState({ isOpen: false, facultyConflicts: [], roomConflicts: [], onConfirm: null });
  
  const [formData, setFormData] = useState({
    branchId: '',
    facultyId: '',
    subjectId: '',
    timeSlotId: '',
    useCustomTime: false,
    startTime: '',
    endTime: '',
    day: 'Monday',
    roomNumber: '',
    type: 'lecture',
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const filteredEntries = timetableEntries.filter(entry => {
    const branch = entry.branchId;
    const faculty = entry.facultyId;
    const subject = entry.subjectId;

    const matchesSearch = !searchTerm ||
      (branch?.name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (faculty?.name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (subject?.name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      entry.roomNumber.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDay = !filterDay || entry.day === filterDay;
    const matchesBranch = !filterBranch || branch?._id === filterBranch;

    return matchesSearch && matchesDay && matchesBranch;
  });

  const checkFacultyConflicts = (facultyId, day, timeSlotId, startTime, endTime, excludeEntryId = null) => {
    // determine target start/end using either a preset slot id or explicit start/end
    let targetStart = null;
    let targetEnd = null;
    if (timeSlotId) {
      const sel = timeSlots.find(slot => slot.id === timeSlotId);
      if (!sel) return [];
      targetStart = sel.startTime;
      targetEnd = sel.endTime;
    } else if (startTime && endTime) {
      targetStart = startTime;
      targetEnd = endTime;
    } else {
      return [];
    }

    return timetableEntries.filter(entry => {
      if (excludeEntryId && (entry._id === excludeEntryId || entry.id === excludeEntryId)) return false;

      const entryFacultyId = entry.facultyId?._id;
      const entryStart = entry.timeSlot?.startTime;
      const entryEnd = entry.timeSlot?.endTime;

      return entryFacultyId === facultyId &&
             entry.day === day &&
             entryStart === targetStart && entryEnd === targetEnd;
    });
  };

  const checkRoomConflicts = (roomNumber, day, timeSlotId, startTime, endTime, excludeEntryId = null) => {
    let targetStart = null;
    let targetEnd = null;
    if (timeSlotId) {
      const sel = timeSlots.find(slot => slot.id === timeSlotId);
      if (!sel) return [];
      targetStart = sel.startTime;
      targetEnd = sel.endTime;
    } else if (startTime && endTime) {
      targetStart = startTime;
      targetEnd = endTime;
    } else {
      return [];
    }

    return timetableEntries.filter(entry => {
      if (excludeEntryId && (entry._id === excludeEntryId || entry.id === excludeEntryId)) return false;

      const entryStart = entry.timeSlot?.startTime;
      const entryEnd = entry.timeSlot?.endTime;

      return entry.roomNumber === roomNumber &&
             entry.day === day &&
             entryStart === targetStart && entryEnd === targetEnd;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check for faculty conflicts (support preset slot or custom start/end)
    const facultyConflicts = checkFacultyConflicts(
      formData.facultyId,
      formData.day,
      formData.useCustomTime ? '' : formData.timeSlotId,
      formData.startTime,
      formData.endTime,
      editingEntry ? (editingEntry._id || editingEntry.id) : null
    );

    // Check for room conflicts
    const roomConflicts = checkRoomConflicts(
      formData.roomNumber,
      formData.day,
      formData.useCustomTime ? '' : formData.timeSlotId,
      formData.startTime,
      formData.endTime,
      editingEntry ? (editingEntry._id || editingEntry.id) : null
    );

    if (facultyConflicts.length > 0 || roomConflicts.length > 0) {
      setConflictModal({
        isOpen: true,
        facultyConflicts,
        roomConflicts,
        onConfirm: () => {
          proceedWithSubmission();
          setConflictModal({ isOpen: false, facultyConflicts: [], roomConflicts: [], onConfirm: null });
        }
      });
      return;
    }

    proceedWithSubmission();
  };

  const proceedWithSubmission = () => {
    let entryData = { ...formData };
    if (formData.useCustomTime) {
      // compute duration in minutes
      const [sh, sm] = formData.startTime.split(':').map(Number);
      const [eh, em] = formData.endTime.split(':').map(Number);
      let duration = ((eh * 60 + em) - (sh * 60 + sm));
      if (duration < 0) duration = 0;
      entryData.timeSlot = {
        startTime: formData.startTime,
        endTime: formData.endTime,
        duration,
      };
    } else {
      const selectedTimeSlot = timeSlots.find(slot => slot.id === formData.timeSlotId) || { startTime: '', endTime: '', duration: 0 };
      entryData.timeSlot = {
        startTime: selectedTimeSlot.startTime,
        endTime: selectedTimeSlot.endTime,
        duration: selectedTimeSlot.duration,
      };
    }
    // clean up transient fields
    delete entryData.timeSlotId;
    delete entryData.useCustomTime;
    delete entryData.startTime;
    delete entryData.endTime;
    if (editingEntry) {
      updateTimetableEntry(editingEntry._id || editingEntry.id, entryData);
    } else {
      addTimetableEntry(entryData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      branchId: '',
      facultyId: '',
      subjectId: '',
      timeSlotId: '',
      useCustomTime: false,
      startTime: '',
      endTime: '',
      day: 'Monday',
      roomNumber: '',
      type: 'lecture',
    });
    setEditingEntry(null);
    setIsModalOpen(false);
  };



  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this timetable entry?')) {
      deleteTimetableEntry(id);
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

  const getEntryDetails = (entry) => {
    const branch = entry.branchId;
    const faculty = entry.facultyId;
    const subject = entry.subjectId;
    const found = timeSlots.find(t => t.startTime === entry.timeSlot.startTime && t.endTime === entry.timeSlot.endTime);
    const timeSlot = found || (entry.timeSlot || { startTime: '', endTime: '', duration: 0 });

    return { branch, faculty, subject, timeSlot };
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Timetable Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 shadow-lg"
        >
          <Plus className="h-4 w-4" />
          <span>Add Schedule Entry</span>
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search entries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-sm"
          />
        </div>

        <select
          value={filterDay}
          onChange={(e) => setFilterDay(e.target.value)}
          className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-sm"
        >
          <option value="">All Days</option>
          {days.map(day => (
            <option key={day} value={day}>{day}</option>
          ))}
        </select>

        <select
          value={filterBranch}
          onChange={(e) => setFilterBranch(e.target.value)}
          className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-sm"
        >
          <option value="">All Branches</option>
          {branches.map(branch => (
            <option key={branch._id} value={branch._id}>{branch.name}</option>
          ))}
        </select>
      </div>

      {/* Timetable Entries */}
      <div className="space-y-4">
        {filteredEntries.map((entry) => {
          const { branch, faculty, subject, timeSlot } = getEntryDetails(entry);
          
          return (
            <div key={entry.id} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <span className="font-semibold text-gray-900">{entry.day}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-green-600" />
                      <span className="font-medium text-gray-700">
                        {timeSlot?.startTime} - {timeSlot?.endTime}
                      </span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(entry.type)}`}>
                      {entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}
                    </span>
                  </div>

                  <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-center space-x-2">
                      <Building className="h-4 w-4 text-purple-600" />
                      <div>
                        <span className="text-sm text-gray-600">Branch:</span>
                        <p className="font-medium text-gray-900 truncate">{branch?.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-indigo-600" />
                      <div>
                        <span className="text-sm text-gray-600">Faculty:</span>
                        <p className="font-medium text-gray-900 truncate">{faculty?.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-4 w-4 text-emerald-600" />
                      <div>
                        <span className="text-sm text-gray-600">Subject:</span>
                        <p className="font-medium text-gray-900 truncate">{subject?.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-red-600" />
                      <div>
                        <span className="text-sm text-gray-600">Room:</span>
                        <p className="font-medium text-gray-900">{entry.roomNumber}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setEditingEntry(entry);
                      const foundSlot = timeSlots.find(slot => slot.startTime === entry.timeSlot.startTime && slot.endTime === entry.timeSlot.endTime);
                      const timeSlotId = foundSlot?.id;
                      setFormData({
                        branchId: entry.branchId?._id,
                        facultyId: entry.facultyId?._id,
                        subjectId: entry.subjectId?._id,
                        timeSlotId: timeSlotId || '',
                        useCustomTime: !timeSlotId,
                        startTime: timeSlotId ? '' : (entry.timeSlot?.startTime || ''),
                        endTime: timeSlotId ? '' : (entry.timeSlot?.endTime || ''),
                        day: entry.day,
                        roomNumber: entry.roomNumber,
                        type: entry.type,
                      });
                      setIsModalOpen(true);
                    }}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(entry._id || entry.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredEntries.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Timetable Entries Found</h3>
          <p className="text-gray-600">
            {searchTerm || filterDay || filterBranch 
              ? 'No entries match your current filters.' 
              : 'Start by adding your first timetable entry.'
            }
          </p>
        </div>
      )}

      {/* Conflict Modal */}
      {conflictModal.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Conflict Detected</h3>
                <p className="text-sm text-gray-600">There are scheduling conflicts with your changes:</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              {/* Faculty Conflicts */}
              {conflictModal.facultyConflicts.length > 0 && (
                <div>
                  <h4 className="font-semibold text-red-800 mb-2 flex items-center">
                    <span className="w-2 h-2 bg-red-600 rounded-full mr-2"></span>
                    Faculty Conflicts
                  </h4>
                  <div className="space-y-2">
                    {conflictModal.facultyConflicts.map((conflict, index) => {
                      const { branch, faculty, subject, timeSlot } = getEntryDetails(conflict);
                      return (
                        <div key={`faculty-${index}`} className="bg-red-50 border border-red-200 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Calendar className="h-4 w-4 text-red-600" />
                              <span className="font-medium text-red-800">{conflict.day}</span>
                              <Clock className="h-4 w-4 text-red-600" />
                              <span className="text-red-700">{timeSlot?.startTime} - {timeSlot?.endTime}</span>
                            </div>
                          </div>
                          <div className="mt-2 text-sm text-red-700">
                            <span className="font-medium">Faculty:</span> {faculty?.name} •
                            <span className="font-medium"> Subject:</span> {subject?.name} •
                            <span className="font-medium"> Branch:</span> {branch?.name} •
                            <span className="font-medium"> Room:</span> {conflict.roomNumber}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Room Conflicts */}
              {conflictModal.roomConflicts.length > 0 && (
                <div>
                  <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mr-2"></span>
                    Room Conflicts - Same Room Allocated
                  </h4>
                  <div className="space-y-2">
                    {conflictModal.roomConflicts.map((conflict, index) => {
                      const { branch, faculty, subject, timeSlot } = getEntryDetails(conflict);
                      return (
                        <div key={`room-${index}`} className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <MapPin className="h-4 w-4 text-orange-600" />
                              <span className="font-medium text-orange-800">Room {conflict.roomNumber}</span>
                              <Clock className="h-4 w-4 text-orange-600" />
                              <span className="text-orange-700">{timeSlot?.startTime} - {timeSlot?.endTime}</span>
                            </div>
                          </div>
                          <div className="mt-2 text-sm text-orange-700">
                            <span className="font-medium">Faculty:</span> {faculty?.name} •
                            <span className="font-medium"> Subject:</span> {subject?.name} •
                            <span className="font-medium"> Branch:</span> {branch?.name} •
                            <span className="font-medium"> Day:</span> {conflict.day}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setConflictModal({ isOpen: false, facultyConflicts: [], roomConflicts: [], onConfirm: null })}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={conflictModal.onConfirm}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200"
              >
                Proceed Anyway
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {editingEntry ? 'Edit Timetable Entry' : 'Add New Timetable Entry'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Branch</label>
                  <select
                    required
                    value={formData.branchId}
                    onChange={(e) => setFormData(prev => ({ ...prev, branchId: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Select Branch</option>
                    {branches.map(branch => (
                      <option key={branch._id} value={branch._id}>{branch.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Faculty</label>
                  <select
                    required
                    value={formData.facultyId}
                    onChange={(e) => setFormData(prev => ({ ...prev, facultyId: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Select Faculty</option>
                    {faculties.map(faculty => (
                      <option key={faculty._id} value={faculty._id}>{faculty.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select
                    required
                    value={formData.subjectId}
                    onChange={(e) => setFormData(prev => ({ ...prev, subjectId: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Select Subject</option>
                    {subjects.map(subject => (
                      <option key={subject._id} value={subject._id}>{subject.name} ({subject.code})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Time Slot</label>

                  <div className="flex items-center space-x-4 mb-2">
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="timeType"
                        checked={!formData.useCustomTime}
                        onChange={() => setFormData(prev => ({ ...prev, useCustomTime: false, startTime: '', endTime: '' }))}
                      />
                      <span className="text-sm">Preset</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="timeType"
                        checked={formData.useCustomTime}
                        onChange={() => setFormData(prev => ({ ...prev, useCustomTime: true, timeSlotId: '' }))}
                      />
                      <span className="text-sm">Custom</span>
                    </label>
                  </div>

                  {!formData.useCustomTime ? (
                    <select
                      required
                      value={formData.timeSlotId}
                      onChange={(e) => setFormData(prev => ({ ...prev, timeSlotId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="">Select Time Slot</option>
                      {timeSlots.map(slot => (
                        <option key={slot.id} value={slot.id}>{slot.startTime} - {slot.endTime}</option>
                      ))}
                    </select>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                        <input
                          type="time"
                          required
                          value={formData.startTime}
                          onChange={(e) => setFormData(prev => ({ ...prev, startTime: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                        <input
                          type="time"
                          required
                          value={formData.endTime}
                          onChange={(e) => setFormData(prev => ({ ...prev, endTime: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Day</label>
                  <select
                    value={formData.day}
                    onChange={(e) => setFormData(prev => ({ ...prev, day: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {days.map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Room Number</label>
                  <input
                    type="text"
                    required
                    value={formData.roomNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, roomNumber: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Enter room number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="lecture">Lecture</option>
                    <option value="lab">Lab</option>
                    <option value="tutorial">Tutorial</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200"
                >
                  {editingEntry ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default TimetableManagement;