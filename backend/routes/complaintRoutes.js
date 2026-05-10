const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getComplaints,
  getComplaint,
  updateComplaint,
  deleteComplaint,
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/auth');

router
  .route('/')
  .post(protect, authorize('student'), createComplaint)
  .get(protect, getComplaints);

router
  .route('/:id')
  .get(protect, getComplaint)
  .put(protect, authorize('admin'), updateComplaint)
  .delete(protect, authorize('admin'), deleteComplaint);

module.exports = router;
