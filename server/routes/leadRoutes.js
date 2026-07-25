const express = require('express');
const router = express.Router();
const {
  createLead,
  getLeads,
  updateLeadStatus,
  getLeadStats,
  exportLeadsCSV
} = require('../controllers/leadController');
const {
  createLeadValidator,
  updateLeadStatusValidator
} = require('../validators/leadValidator');
const { protect } = require('../middleware/authMiddleware');

// Public lead submission
router.post('/', createLeadValidator, createLead);

// Protected Admin Routes
router.get('/', protect, getLeads);
router.get('/search', protect, getLeads); // Alias matching /api/leads/search specification
router.get('/stats', protect, getLeadStats);
router.get('/export', protect, exportLeadsCSV);
router.patch('/:id', protect, updateLeadStatusValidator, updateLeadStatus);

module.exports = router;
