import React, { createContext, useContext, useState, useEffect } from 'react';
import { facultyAPI, subjectAPI, branchAPI, timetableAPI } from '../services/api';

const TimetableContext = createContext(undefined);

export function TimetableProvider({ children }) {
  const [faculties, setFaculties] = useState([]);
  const [branches, setBranches] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [timeSlots, setTimeSlots] = useState([
    { id: "1", startTime: "09:00", endTime: "10:00", duration: 60 },
    { id: "2", startTime: "10:00", endTime: "11:00", duration: 60 },
    { id: "3", startTime: "11:00", endTime: "12:00", duration: 60 },
    { id: "4", startTime: "12:00", endTime: "13:00", duration: 60 },
    { id: "5", startTime: "13:00", endTime: "14:00", duration: 60 },
    { id: "6", startTime: "14:00", endTime: "15:00", duration: 60 },
    { id: "7", startTime: "15:00", endTime: "16:00", duration: 60 },
    { id: "8", startTime: "16:00", endTime: "17:00", duration: 60 },
    { id: "9", startTime: "17:00", endTime: "18:00", duration: 60 },
  ]);
  const [timetableEntries, setTimetableEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load initial data from API
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      setLoading(true);
      const [facultiesData, branchesData, subjectsData, entriesData] = await Promise.all([
        facultyAPI.getAll(),
        branchAPI.getAll(),
        subjectAPI.getAll(),
        timetableAPI.getAll(),
      ]);
      setFaculties(facultiesData);
      setBranches(branchesData);
      setSubjects(subjectsData);
      setTimetableEntries(entriesData);
      setError(null);
    } catch (err) {
      console.error('Error loading data:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Faculty CRUD operations
  const addFaculty = async (faculty) => {
    try {
      const newFaculty = await facultyAPI.create(faculty);
      setFaculties(prev => [...prev, newFaculty]);
      return newFaculty;
    } catch (err) {
      console.error('Error adding faculty:', err);
      throw err;
    }
  };

  const updateFaculty = async (id, updates) => {
    try {
      const updatedFaculty = await facultyAPI.update(id, updates);
      setFaculties(prev => prev.map(faculty =>
        faculty._id === id ? updatedFaculty : faculty
      ));
      return updatedFaculty;
    } catch (err) {
      console.error('Error updating faculty:', err);
      throw err;
    }
  };

  const deleteFaculty = async (id) => {
    try {
      await facultyAPI.delete(id);
      setFaculties(prev => prev.filter(faculty => faculty._id !== id));
      setTimetableEntries(prev => prev.filter(entry => entry.facultyId?._id !== id));
    } catch (err) {
      console.error('Error deleting faculty:', err);
      throw err;
    }
  };

  // Subject CRUD operations
  const addSubject = async (subject) => {
    try {
      const newSubject = await subjectAPI.create(subject);
      setSubjects(prev => [...prev, newSubject]);
      return newSubject;
    } catch (err) {
      console.error('Error adding subject:', err);
      throw err;
    }
  };

  const updateSubject = async (id, updates) => {
    try {
      const updatedSubject = await subjectAPI.update(id, updates);
      setSubjects(prev => prev.map(subject =>
        subject._id === id ? updatedSubject : subject
      ));
      return updatedSubject;
    } catch (err) {
      console.error('Error updating subject:', err);
      throw err;
    }
  };

  const deleteSubject = async (id) => {
    try {
      await subjectAPI.delete(id);
      setSubjects(prev => prev.filter(subject => subject._id !== id));
      setTimetableEntries(prev => prev.filter(entry => entry.subjectId?._id !== id));
    } catch (err) {
      console.error('Error deleting subject:', err);
      throw err;
    }
  };

  // Branch CRUD operations
  const addBranch = async (branch) => {
    try {
      const newBranch = await branchAPI.create(branch);
      setBranches(prev => [...prev, newBranch]);
      return newBranch;
    } catch (err) {
      console.error('Error adding branch:', err);
      throw err;
    }
  };

  const updateBranch = async (id, updates) => {
    try {
      const updatedBranch = await branchAPI.update(id, updates);
      setBranches(prev => prev.map(branch =>
        branch._id === id ? updatedBranch : branch
      ));
      return updatedBranch;
    } catch (err) {
      console.error('Error updating branch:', err);
      throw err;
    }
  };

  const deleteBranch = async (id) => {
    try {
      await branchAPI.delete(id);
      setBranches(prev => prev.filter(branch => branch._id !== id));
      setTimetableEntries(prev => prev.filter(entry => entry.branchId?._id !== id));
    } catch (err) {
      console.error('Error deleting branch:', err);
      throw err;
    }
  };

  // Timetable Entry CRUD operations
  const addTimetableEntry = async (entry) => {
    try {
      const newEntry = await timetableAPI.create(entry);
      setTimetableEntries(prev => [...prev, newEntry]);
      return newEntry;
    } catch (err) {
      console.error('Error adding timetable entry:', err);
      throw err;
    }
  };

  const updateTimetableEntry = async (id, updates) => {
    try {
      const updatedEntry = await timetableAPI.update(id, updates);
      setTimetableEntries(prev => prev.map(entry =>
        entry._id === id ? updatedEntry : entry
      ));
      return updatedEntry;
    } catch (err) {
      console.error('Error updating timetable entry:', err);
      throw err;
    }
  };

  const deleteTimetableEntry = async (id) => {
    try {
      await timetableAPI.delete(id);
      setTimetableEntries(prev => prev.filter(entry => entry._id !== id));
    } catch (err) {
      console.error('Error deleting timetable entry:', err);
      throw err;
    }
  };

  // Bulk delete operations
  const deleteAllFaculties = async () => {
    try {
      await facultyAPI.deleteAll();
      await loadAllData();
    } catch (err) {
      console.error('Error deleting all faculties:', err);
      throw err;
    }
  };

  const deleteAllSubjects = async () => {
    try {
      await subjectAPI.deleteAll();
      await loadAllData();
    } catch (err) {
      console.error('Error deleting all subjects:', err);
      throw err;
    }
  };

  const deleteAllBranches = async () => {
    try {
      await branchAPI.deleteAll();
      await loadAllData();
    } catch (err) {
      console.error('Error deleting all branches:', err);
      throw err;
    }
  };

  const deleteAllTimetableEntries = async () => {
    try {
      await timetableAPI.deleteAll();
      await loadAllData();
    } catch (err) {
      console.error('Error deleting all timetable entries:', err);
      throw err;
    }
  };

  const searchByBranchAndDay = (branchId, day) => {
    return timetableEntries.filter(entry => {
      const entryBranchId = entry.branchId?._id || entry.branchId?.id || entry.branchId;
      return String(entryBranchId) === String(branchId) && entry.day === day;
    });
  };

  const searchByFacultyAndDay = (facultyId, day) => {
    return timetableEntries.filter(entry => {
      const entryFacultyId = entry.facultyId?._id || entry.facultyId?.id || entry.facultyId;
      return String(entryFacultyId) === String(facultyId) && entry.day === day;
    });
  };

  return (
    <TimetableContext.Provider value={{
      faculties,
      subjects,
      branches,
      timeSlots,
      timetableEntries,
      loading,
      error,
      addFaculty,
      updateFaculty,
      deleteFaculty,
      addSubject,
      updateSubject,
      deleteSubject,
      addBranch,
      updateBranch,
      deleteBranch,
      addTimetableEntry,
      updateTimetableEntry,
      deleteTimetableEntry,
      deleteAllFaculties,
      deleteAllSubjects,
      deleteAllBranches,
      deleteAllTimetableEntries,
      searchByBranchAndDay,
      searchByFacultyAndDay,
      refreshData: loadAllData,
    }}>
      {children}
    </TimetableContext.Provider>
  );
}

export function useTimetable() {
  const context = useContext(TimetableContext);
  if (context === undefined) {
    throw new Error('useTimetable must be used within a TimetableProvider');
  }
  return context;
}
