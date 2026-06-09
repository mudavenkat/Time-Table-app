const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Faculty = require('../models/Faculty');

// @route   GET /api/faculties
// @desc    Get all faculties
// @access  Public
router.get('/', async (req, res) => {
  try {
    const faculties = await Faculty.find();
    res.json({
      success: true,
      data: faculties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   POST /api/faculties
// @desc    Create new faculty
// @access  Private (Admin)
router.post('/', protect, async (req, res) => {
  try {
    const faculty = await Faculty.create(req.body);
    res.status(201).json({
      success: true,
      data: faculty,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   PUT /api/faculties/:id
// @desc    Update faculty
// @access  Private (Admin)
router.put('/:id', protect, async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found',
      });
    }

    res.json({
      success: true,
      data: faculty,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   DELETE /api/faculties/:id
// @desc    Delete faculty
// @access  Private (Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndDelete(req.params.id);

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found',
      });
    }

    res.json({
      success: true,
      message: 'Faculty deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   DELETE /api/faculties
// @desc    Delete all faculties
// @access  Private (Admin)
router.delete('/', protect, async (req, res) => {
  try {
    await Faculty.deleteMany({});
    res.json({
      success: true,
      message: 'All faculties deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

module.exports = router;

