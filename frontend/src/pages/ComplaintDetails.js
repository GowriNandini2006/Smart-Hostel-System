import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FaArrowLeft, FaCalendar, FaUser, FaHome } from 'react-icons/fa';

const ComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  const fetchComplaint = async () => {
    try {
      const response = await api.get(`/complaints/${id}`);
      setComplaint(response.data.data);
      setAdminNotes(response.data.data.adminNotes || '');
    } catch (error) {
      toast.error('Failed to fetch complaint details');
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    setUpdating(true);
    try {
      await api.put(`/complaints/${id}`, { status: newStatus, adminNotes });
      toast.success('Status updated successfully');
      fetchComplaint();
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'status-pending';
      case 'In Progress':
        return 'status-in-progress';
      case 'Resolved':
        return 'status-resolved';
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <FaArrowLeft />
        <span>Back</span>
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl font-bold text-gray-800">
              Complaint Details
            </h1>
            <span className={getStatusClass(complaint.status)}>
              {complaint.status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex items-center space-x-3">
              <FaUser className="text-gray-400 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Student Name</p>
                <p className="font-medium text-gray-800">
                  {complaint.studentName}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <FaHome className="text-gray-400 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Room & Hostel</p>
                <p className="font-medium text-gray-800">
                  Room {complaint.roomNumber}, {complaint.hostelName}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <FaCalendar className="text-gray-400 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Submitted On</p>
                <p className="font-medium text-gray-800">
                  {new Date(complaint.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">
                C
              </div>
              <div>
                <p className="text-sm text-gray-500">Category</p>
                <p className="font-medium text-gray-800">{complaint.category}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {complaint.description}
            </p>
          </div>

          {complaint.image && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Attached Image
              </h2>
              <img
                src={complaint.image}
                alt="Complaint"
                className="rounded-lg shadow-md max-w-full h-auto"
              />
            </div>
          )}

          {isAdmin && (
            <div className="border-t pt-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Admin Actions
              </h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Notes
                </label>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  rows="4"
                  className="input-field"
                  placeholder="Add notes about this complaint..."
                ></textarea>
              </div>

              <div className="flex space-x-3">
                {complaint.status !== 'In Progress' && (
                  <button
                    onClick={() => handleStatusUpdate('In Progress')}
                    disabled={updating}
                    className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors disabled:opacity-50"
                  >
                    Mark In Progress
                  </button>
                )}
                {complaint.status !== 'Resolved' && (
                  <button
                    onClick={() => handleStatusUpdate('Resolved')}
                    disabled={updating}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                  >
                    Mark Resolved
                  </button>
                )}
                {complaint.status !== 'Pending' && (
                  <button
                    onClick={() => handleStatusUpdate('Pending')}
                    disabled={updating}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                  >
                    Mark Pending
                  </button>
                )}
              </div>
            </div>
          )}

          {complaint.resolvedAt && (
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <p className="text-green-800">
                <strong>Resolved on:</strong>{' '}
                {new Date(complaint.resolvedAt).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;
