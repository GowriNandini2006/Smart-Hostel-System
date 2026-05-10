const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
    },
    roomNumber: {
      type: String,
      required: [true, 'Room number is required'],
    },
    hostelName: {
      type: String,
      required: [true, 'Hostel name is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Electricity',
        'Water',
        'WiFi',
        'Cleaning',
        'Furniture',
        'Plumbing',
        'Security',
        'Maintenance',
        'Other',
      ],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      minlength: 10,
      maxlength: 1000,
    },
    image: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved'],
      default: 'Pending',
    },
    adminNotes: {
      type: String,
      default: '',
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
complaintSchema.index({ userId: 1, status: 1 });
complaintSchema.index({ category: 1 });
complaintSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Complaint', complaintSchema);
