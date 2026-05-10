const Complaint = require('../models/Complaint');

// @desc    Get complaint statistics
// @route   GET /api/analytics/stats
// @access  Private (Admin)
exports.getStats = async (req, res) => {
  try {
    // Total complaints
    const totalComplaints = await Complaint.countDocuments();

    // Status-wise count
    const statusStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    // Category-wise count
    const categoryStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    // Monthly trends (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrends = await Complaint.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 },
      },
    ]);

    // Average resolution time (in days)
    const resolvedComplaints = await Complaint.find({
      status: 'Resolved',
      resolvedAt: { $exists: true },
    });

    let avgResolutionTime = 0;
    if (resolvedComplaints.length > 0) {
      const totalTime = resolvedComplaints.reduce((acc, complaint) => {
        const timeDiff = complaint.resolvedAt - complaint.createdAt;
        return acc + timeDiff;
      }, 0);
      avgResolutionTime = totalTime / resolvedComplaints.length / (1000 * 60 * 60 * 24); // Convert to days
    }

    // Recent complaints
    const recentComplaints = await Complaint.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('userId', 'name email');

    res.status(200).json({
      success: true,
      data: {
        totalComplaints,
        statusStats,
        categoryStats,
        monthlyTrends,
        avgResolutionTime: avgResolutionTime.toFixed(2),
        recentComplaints,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get hostel-wise statistics
// @route   GET /api/analytics/hostel-stats
// @access  Private (Admin)
exports.getHostelStats = async (req, res) => {
  try {
    const hostelStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$hostelName',
          total: { $sum: 1 },
          pending: {
            $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] },
          },
          inProgress: {
            $sum: { $cond: [{ $eq: ['$status', 'In Progress'] }, 1, 0] },
          },
          resolved: {
            $sum: { $cond: [{ $eq: ['$status', 'Resolved'] }, 1, 0] },
          },
        },
      },
      {
        $sort: { total: -1 },
      },
    ]);

    res.status(200).json({
      success: true,
      data: hostelStats,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
