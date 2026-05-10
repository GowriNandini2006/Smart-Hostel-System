const express = require('express');
const router = express.Router();
const { getStats, getHostelStats } = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/stats', protect, authorize('admin'), getStats);
router.get('/hostel-stats', protect, authorize('admin'), getHostelStats);

module.exports = router;
