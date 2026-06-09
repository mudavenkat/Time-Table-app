const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Branch = require('../models/Branch');

// @route   GET /api/branches
// @desc    Get all branches
// @access  Public
router.get('/', async (req, res) => {
  try {
    const branches = await Branch.find();
    res.json({
      success: true,
      data: branches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   POST /api/branches
// @desc    Create new branch
// @access  Private (Admin)
router.post('/', protect, async (req, res) => {
  try {
    const branch = await Branch.create(req.body);
    res.status(201).json({
      success: true,
      data: branch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   PUT /api/branches/:id
// @desc    Update branch
// @access  Private (Admin)
router.put('/:id', protect, async (req, res) => {
  try {
    const branch = await Branch.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!branch) {
      return res.status(404).json({
        success: false,
        message: 'Branch not found',
      });
    }

    res.json({
      success: true,
      data: branch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   DELETE /api/branches
// @desc    Delete all branches
// @access  Private (Admin)
router.delete('/', protect, async (req, res) => {
  try {
    await Branch.deleteMany({});
    res.json({
      success: true,
      message: 'All branches deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// @route   DELETE /api/branches/:id
// @desc    Delete branch
// @access  Private (Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const branch = await Branch.findByIdAndDelete(req.params.id);

    if (!branch) {
      return res.status(404).json({
        success: false,
        message: 'Branch not found',
      });
    }

    res.json({
      success: true,
      message: 'Branch deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

module.exports = router;

