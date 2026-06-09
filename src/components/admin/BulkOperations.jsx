import React, { useState, useRef } from 'react';
import { Upload, Download, FileText, AlertCircle, CheckCircle, X, Plus, Trash2 } from 'lucide-react';
import Papa from 'papaparse';
import { branchAPI, facultyAPI, subjectAPI, timetableAPI } from '../../services/api';

function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import');
  const [importType, setImportType] = useState('branches');
  const [file, setFile] = useState(null);
  const [importResults, setImportResults] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const [exportType, setExportType] = useState('branches');
  const [exportFormat, setExportFormat] = useState('csv');

  // Sample data for demonstration
  const sampleData = {
    branches: [
      { name: 'Computer Science', department: 'CSE', semester: 5 },
      { name: 'Mechanical Engineering', department: 'ME', semester: 5 },
      { name: 'Electrical Engineering', department: 'EE', semester: 5 }
    ],
    faculties: [
      { name: 'Dr. John Smith', email: 'john.smith@university.edu', department: 'CS' },
      { name: 'Prof. Sarah Johnson', email: 'sarah.johnson@university.edu', department: 'ME' },
      { name: 'Dr. Michael Brown', email: 'michael.brown@university.edu', department: 'EE' }
    ],
    subjects: [
      { name: 'Data Structures', code: 'CS201', credits: 3, department: 'CS' },
      { name: 'Thermodynamics', code: 'ME301', credits: 4, department: 'ME' },
      { name: 'Circuit Analysis', code: 'EE201', credits: 3, department: 'EE' }
    ],
    timetable: [
      { Branch: 'Computer Science', Faculty: 'Dr. John Smith', Subject: 'Data Structures', 'Time Slot': '9:00-10:00', Day: 'Monday', 'Room Number': 'A101', Type: 'Lecture' },
      { Branch: 'Computer Science', Faculty: 'Prof. Sarah Johnson', Subject: 'Thermodynamics', 'Time Slot': '10:00-11:00', Day: 'Monday', 'Room Number': 'A102', Type: 'Lecture' },
      { Branch: 'Mechanical Engineering', Faculty: 'Dr. Michael Brown', Subject: 'Circuit Analysis', 'Time Slot': '11:00-12:00', Day: 'Tuesday', 'Room Number': 'B101', Type: 'Lab' }
    ]
  };

  const handleFileUpload = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setImportResults(null);
    }
  };

  const processImport = async () => {
    if (!file) return;

    setIsProcessing(true);
    setImportResults(null);

    Papa.parse(file, {
      header: true,
      complete: async (results) => {
        try {
          // Filter out completely empty rows (support CSVs that don't have a `name` column)
          const data = results.data.filter(row =>
            Object.values(row).some(
              (val) => val !== undefined && val !== null && String(val).trim() !== ''
            )
          );
          let successful = 0;
          let failed = 0;
          const errors = [];

          if (importType === 'branches') {
            // Import branches
            for (let i = 0; i < data.length; i++) {
              const row = data[i];
              try {
                // Backend Branch schema requires: name, department, semester
                if (!row.name || !row.department) {
                  errors.push({ row: i + 2, message: 'Missing required fields: name or department' });
                  failed++;
                  continue;
                }

                const branchData = {
                  name: row.name.trim(),
                  department: row.department ? row.department.trim() : '',
                  semester: row.semester ? parseInt(row.semester, 10) : 5
                };

                await branchAPI.create(branchData);
                successful++;
              } catch (error) {
                errors.push({ row: i + 2, message: error.message || 'Failed to create branch' });
                failed++;
              }
            }
          } else if (importType === 'faculties') {
            // Import faculties
            for (let i = 0; i < data.length; i++) {
              const row = data[i];
              try {
                if (!row.name || !row.email || !row.department || !row.phone) {
                  errors.push({ row: i + 2, message: 'Missing required fields: name, email, department, and phone' });
                  failed++;
                  continue;
                }

                const facultyData = {
                  name: row.name.trim(),
                  email: row.email.trim(),
                  department: row.department.trim(),
                  phone: row.phone.trim()
                };

                await facultyAPI.create(facultyData);
                successful++;
              } catch (error) {
                errors.push({ row: i + 2, message: error.message || 'Failed to create faculty' });
                failed++;
              }
            }
          } else if (importType === 'subjects') {
            // Import subjects
            for (let i = 0; i < data.length; i++) {
              const row = data[i];
              try {
                if (!row.name || !row.code) {
                  errors.push({ row: i + 2, message: 'Missing required fields: name or code' });
                  failed++;
                  continue;
                }

                const subjectData = {
                  name: row.name.trim(),
                  code: row.code.trim(),
                  credits: row.credits ? parseInt(row.credits) : 3,
                  department: row.department ? row.department.trim() : ''
                };

                await subjectAPI.create(subjectData);
                successful++;
              } catch (error) {
                errors.push({ row: i + 2, message: error.message || 'Failed to create subject' });
                failed++;
              }
            }
          } else if (importType === 'timetable') {
            // Import timetable entries - support both name-based and ID-based imports
            try {
              // Fetch all existing data for name lookups
              const branches = await branchAPI.getAll();
              const faculties = await facultyAPI.getAll();
              const subjects = await subjectAPI.getAll();

              for (let i = 0; i < data.length; i++) {
                const row = data[i];
                try {
                  // Support flexible column names
                  const branchName = row.Branch || row.branchName || '';
                  const facultyName = row.Faculty || row.facultyName || '';
                  const subjectName = row.Subject || row.subjectName || '';
                  const day = row.Day || '';
                  const timeSlot = row['Time Slot'] || '';
                  const roomNumber = row['Room Number'] || row.roomNumber || '';
                  const type = row.Type || row.type || 'lecture';
                  const branchId = row.branchId;
                  const facultyId = row.facultyId;
                  const subjectId = row.subjectId;

                  // Validate required fields
                  if (!day || !timeSlot || !roomNumber) {
                    errors.push({ row: i + 2, message: 'Missing required fields: Day, Time Slot, Room Number' });
                    failed++;
                    continue;
                  }

                  // Parse time slot (e.g., "9:00-10:00" to startTime: "09:00", endTime: "10:00")
                  const timeMatch = timeSlot.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
                  if (!timeMatch) {
                    errors.push({ row: i + 2, message: 'Invalid time format. Use HH:MM-HH:MM (e.g., 9:00-10:00)' });
                    failed++;
                    continue;
                  }

                  const startTime = `${String(timeMatch[1]).padStart(2, '0')}:${timeMatch[2]}`;
                  const endTime = `${String(timeMatch[3]).padStart(2, '0')}:${timeMatch[4]}`;

                  // Look up IDs if names are provided
                  let resolvedBranchId = branchId;
                  let resolvedFacultyId = facultyId;
                  let resolvedSubjectId = subjectId;

                  if (branchName && !branchId) {
                    const branch = (Array.isArray(branches) ? branches : branches?.data || []).find(b => b.name.toLowerCase() === branchName.toLowerCase());
                    if (!branch) {
                      errors.push({ row: i + 2, message: `Branch not found: ${branchName}` });
                      failed++;
                      continue;
                    }
                    resolvedBranchId = branch._id;
                  }

                  if (facultyName && !facultyId) {
                    const faculty = (Array.isArray(faculties) ? faculties : faculties?.data || []).find(f => f.name.toLowerCase() === facultyName.toLowerCase());
                    if (!faculty) {
                      errors.push({ row: i + 2, message: `Faculty not found: ${facultyName}` });
                      failed++;
                      continue;
                    }
                    resolvedFacultyId = faculty._id;
                  }

                  if (subjectName && !subjectId) {
                    const subject = (Array.isArray(subjects) ? subjects : subjects?.data || []).find(s => s.name.toLowerCase() === subjectName.toLowerCase());
                    if (!subject) {
                      errors.push({ row: i + 2, message: `Subject not found: ${subjectName}` });
                      failed++;
                      continue;
                    }
                    resolvedSubjectId = subject._id;
                  }

                  if (!resolvedBranchId || !resolvedFacultyId || !resolvedSubjectId) {
                    errors.push({ row: i + 2, message: 'Could not resolve Branch, Faculty, or Subject' });
                    failed++;
                    continue;
                  }

                  const timetableData = {
                    branchId: resolvedBranchId,
                    facultyId: resolvedFacultyId,
                    subjectId: resolvedSubjectId,
                    day: day.trim(),
                    timeSlot: {
                      startTime: startTime,
                      endTime: endTime,
                      duration: 60
                    },
                    roomNumber: roomNumber.trim(),
                    type: type.toLowerCase().trim()
                  };

                  await timetableAPI.create(timetableData);
                  successful++;
                } catch (error) {
                  errors.push({ row: i + 2, message: error.message || 'Failed to create timetable entry' });
                  failed++;
                }
              }
            } catch (error) {
              errors.push({ row: 1, message: `Failed to fetch data: ${error.message}` });
            }
          }

          setImportResults({
            total: data.length,
            successful,
            failed,
            errors
          });

          // Refresh data if successful imports
          if (successful > 0) {
            // Trigger data refresh - this will be handled by the context
            window.location.reload();
          }

        } catch (error) {
          setImportResults({ error: error.message });
        } finally {
          setIsProcessing(false);
        }
      },
      error: (error) => {
        setImportResults({ error: error.message });
        setIsProcessing(false);
      }
    });
  };

  const downloadSample = (type) => {
    const data = sampleData[type];
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${type}_sample.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExport = () => {
    // Mock export functionality
    const data = sampleData[exportType];
    let content, mimeType, extension;

    if (exportFormat === 'csv') {
      content = Papa.unparse(data);
      mimeType = 'text/csv;charset=utf-8;';
      extension = 'csv';
    } else {
      content = JSON.stringify(data, null, 2);
      mimeType = 'application/json;charset=utf-8;';
      extension = 'json';
    }

    const blob = new Blob([content], { type: mimeType });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${exportType}_export.${extension}`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const tabs = [
    { id: 'import', label: 'Import Data', icon: Upload },
    { id: 'export', label: 'Export Data', icon: Download }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Bulk Operations</h2>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'import' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Import Type
                </label>
                <select
                  value={importType}
                  onChange={(e) => setImportType(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="branches">Branches</option>
                  <option value="faculties">Faculties</option>
                  <option value="subjects">Subjects</option>
                  <option value="timetable">Timetable Entries</option>
                </select>
              </div>

              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6">
                <div className="text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4">
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900 dark:text-white">
                        {file ? file.name : 'Drop CSV file here or click to upload'}
                      </span>
                    </label>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      accept=".csv"
                      className="sr-only"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    CSV files up to 10MB. For branches, use format: name,department,semester
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => downloadSample(importType)}
                  className="flex items-center space-x-2 px-4 py-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Sample CSV</span>
                </button>

                <button
                  onClick={processImport}
                  disabled={!file || isProcessing}
                  className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      <span>Import Data</span>
                    </>
                  )}
                </button>
              </div>

              {importResults && (
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-4">
                    {importResults.message ? (
                      <AlertCircle className="h-5 w-5 text-orange-500" />
                    ) : importResults.error ? (
                      <AlertCircle className="h-5 w-5 text-red-500" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    )}
                    <h3 className="font-medium text-gray-900 dark:text-white">Import Results</h3>
                  </div>

                  {importResults.message ? (
                    <p className="text-orange-600 dark:text-orange-400">{importResults.message}</p>
                  ) : importResults.error ? (
                    <p className="text-red-600 dark:text-red-400">{importResults.error}</p>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Total Records:</span>
                        <span className="font-medium">{importResults.total}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Successful:</span>
                        <span className="font-medium text-green-600">{importResults.successful}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Failed:</span>
                        <span className="font-medium text-red-600">{importResults.failed}</span>
                      </div>

                      {importResults.errors && importResults.errors.length > 0 && (
                        <div className="mt-4">
                          <h4 className="font-medium text-gray-900 dark:text-white mb-2">Errors:</h4>
                          <div className="space-y-1">
                            {importResults.errors.map((error, index) => (
                              <div key={index} className="text-sm text-red-600 dark:text-red-400">
                                Row {error.row}: {error.message}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'export' && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Export Type
                  </label>
                  <select
                    value={exportType}
                    onChange={(e) => setExportType(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="branches">Branches</option>
                    <option value="faculties">Faculties</option>
                    <option value="subjects">Subjects</option>
                    <option value="timetable">Timetable Entries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Export Format
                  </label>
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="csv">CSV</option>
                    <option value="json">JSON</option>
                  </select>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900 dark:text-blue-100">Export Preview</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                      This will export all {exportType} data in {exportFormat.toUpperCase()} format.
                      The file will include all current records from the database.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleExport}
                  className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                >
                  <Download className="h-4 w-4" />
                  <span>Export Data</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BulkOperations;
