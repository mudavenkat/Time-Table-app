const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const TimetableEntry = require('../models/TimetableEntry');

// @route   GET /api/timetable
// @desc    Get all timetable entries
// @access  Public
router.get('/', async (req, res) => {
  try {
    const entries = await TimetableEntry.find()
      .populate('branchId')
      .populate('facultyId')
      .populate('subjectId');
    
    res.json({
      success: true,
      data: entries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   GET /api/timetable/search
// @desc    Search timetable by branch or faculty
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const { branchId, facultyId, day } = req.query;
    let query = {};

    if (branchId) query.branchId = branchId;
    if (facultyId) query.facultyId = facultyId;
    if (day) query.day = day;

    const entries = await TimetableEntry.find(query)
      .populate('branchId')
      .populate('facultyId')
      .populate('subjectId');

    res.json({
      success: true,
      data: entries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   POST /api/timetable
// @desc    Create new timetable entry
// @access  Private (Admin)
router.post('/', protect, async (req, res) => {
  try {
    const entry = await TimetableEntry.create(req.body);
    
    const populatedEntry = await TimetableEntry.findById(entry._id)
      .populate('branchId')
      .populate('facultyId')
      .populate('subjectId');

    res.status(201).json({
      success: true,
      data: populatedEntry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   PUT /api/timetable/:id
// @desc    Update timetable entry
// @access  Private (Admin)
router.put('/:id', protect, async (req, res) => {
  try {
    const entry = await TimetableEntry.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    .populate('branchId')
    .populate('facultyId')
    .populate('subjectId');

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Timetable entry not found',
      });
    }

    res.json({
      success: true,
      data: entry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   DELETE /api/timetable/:id
// @desc    Delete timetable entry
// @access  Private (Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const entry = await TimetableEntry.findByIdAndDelete(req.params.id);

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Timetable entry not found',
      });
    }

    res.json({
      success: true,
      message: 'Timetable entry deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   DELETE /api/timetable
// @desc    Delete all timetable entries
// @access  Private (Admin)
router.delete('/', protect, async (req, res) => {
  try {
    await TimetableEntry.deleteMany({});
    res.json({
      success: true,
      message: 'All timetable entries deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

module.exports = router;

