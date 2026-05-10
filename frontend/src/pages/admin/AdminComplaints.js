// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import api from '../../utils/api';
// import { toast } from 'react-toastify';
// import { FaEye, FaEdit, FaTrash, FaSearch } from 'react-icons/fa';

// const AdminComplaints = () => {
//   const [complaints, setComplaints] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filters, setFilters] = useState({
//     status: 'all',
//     category: 'all',
//     search: '',
//   });

//   useEffect(() => {
//     fetchComplaints();
//   }, [filters]);

//   const fetchComplaints = async () => {
//     try {
//       const params = {};
//       if (filters.status !== 'all') params.status = filters.status;
//       if (filters.category !== 'all') params.category = filters.category;
//       if (filters.search) params.search = filters.search;

//       const response = await api.get('/complaints', { params });
//       setComplaints(response.data.data);
//     } catch (error) {
//       toast.error('Failed to fetch complaints');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this complaint?')) {
//       try {
//         await api.delete(`/complaints/${id}`);
//         toast.success('Complaint deleted successfully');
//         fetchComplaints();
//       } catch (error) {
//         toast.error('Failed to delete complaint');
//       }
//     }
//   };

//   const handleStatusChange = async (id, newStatus) => {
//     try {
//       await api.put(`/complaints/${id}`, { status: newStatus });
//       toast.success('Status updated successfully');
//       fetchComplaints();
//     } catch (error) {
//       toast.error('Failed to update status');
//     }
//   };

//   const getStatusClass = (status) => {
//     switch (status) {
//       case 'Pending':
//         return 'status-pending';
//       case 'In Progress':
//         return 'status-in-progress';
//       case 'Resolved':
//         return 'status-resolved';
//       default:
//         return '';
//     }
//   };

//   const categories = [
//     'Electricity',
//     'Water',
//     'WiFi',
//     'Cleaning',
//     'Furniture',
//     'Plumbing',
//     'Security',
//     'Maintenance',
//     'Other',
//   ];

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="spinner"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6">
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold text-gray-800">Manage Complaints</h1>
//         <p className="text-gray-600 mt-2">
//           View, filter, and manage all hostel complaints
//         </p>
//       </div>

//       {/* Filters */}
//       <div className="bg-white rounded-lg shadow-md p-6 mb-6">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {/* Search */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Search
//             </label>
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search by name or room..."
//                 value={filters.search}
//                 onChange={(e) =>
//                   setFilters({ ...filters, search: e.target.value })
//                 }
//                 className="input-field pl-10"
//               />
//               <FaSearch className="absolute left-3 top-3 text-gray-400" />
//             </div>
//           </div>

//           {/* Status Filter */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Status
//             </label>
//             <select
//               value={filters.status}
//               onChange={(e) =>
//                 setFilters({ ...filters, status: e.target.value })
//               }
//               className="input-field"
//             >
//               <option value="all">All Status</option>
//               <option value="Pending">Pending</option>
//               <option value="In Progress">In Progress</option>
//               <option value="Resolved">Resolved</option>
//             </select>
//           </div>

//           {/* Category Filter */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Category
//             </label>
//             <select
//               value={filters.category}
//               onChange={(e) =>
//                 setFilters({ ...filters, category: e.target.value })
//               }
//               className="input-field"
//             >
//               <option value="all">All Categories</option>
//               {categories.map((cat) => (
//                 <option key={cat} value={cat}>
//                   {cat}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Complaints Table */}
//       <div className="bg-white rounded-lg shadow-md overflow-hidden">
//         {complaints.length === 0 ? (
//           <div className="text-center py-12">
//             <p className="text-gray-500 text-lg">No complaints found</p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Student
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Room
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Hostel
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Category
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Description
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Status
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Date
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {complaints.map((complaint) => (
//                   <tr key={complaint._id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                       {complaint.studentName}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       {complaint.roomNumber}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       {complaint.hostelName}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       {complaint.category}
//                     </td>
//                     <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
//                       {complaint.description}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <select
//                         value={complaint.status}
//                         onChange={(e) =>
//                           handleStatusChange(complaint._id, e.target.value)
//                         }
//                         className={`text-sm font-medium rounded-full px-3 py-1 border-0 ${
//                           complaint.status === 'Pending'
//                             ? 'bg-red-100 text-red-800'
//                             : complaint.status === 'In Progress'
//                             ? 'bg-yellow-100 text-yellow-800'
//                             : 'bg-green-100 text-green-800'
//                         }`}
//                       >
//                         <option value="Pending">Pending</option>
//                         <option value="In Progress">In Progress</option>
//                         <option value="Resolved">Resolved</option>
//                       </select>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       {new Date(complaint.createdAt).toLocaleDateString()}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm">
//                       <div className="flex space-x-2">
//                         <Link
//                           to={`/admin/complaint/${complaint._id}`}
//                           className="text-blue-600 hover:text-blue-900"
//                           title="View Details"
//                         >
//                           <FaEye />
//                         </Link>
//                         <button
//                           onClick={() => handleDelete(complaint._id)}
//                           className="text-red-600 hover:text-red-900"
//                           title="Delete"
//                         >
//                           <FaTrash />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminComplaints;




import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-toastify';
import { FaEye, FaTrash, FaSearch } from 'react-icons/fa';

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    search: '',
  });

  // ✅ Fetch complaints
  const fetchComplaints = async () => {
    try {
      const params = {};
      if (filters.status !== 'all') params.status = filters.status;
      if (filters.category !== 'all') params.category = filters.category;
      if (filters.search) params.search = filters.search;

      const response = await api.get('/complaints', { params });
      setComplaints(response.data.data);
    } catch (error) {
      console.log(error);
      toast.error('Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [filters]);

  // ❌ DELETE complaint
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this complaint?')) {
      try {
        await api.delete(`/complaints/${id}`);
        toast.success('Complaint deleted successfully');
        fetchComplaints();
      } catch (error) {
        toast.error('Failed to delete complaint');
      }
    }
  };

  // ✅ FIXED STATUS UPDATE FUNCTION
  const handleStatusChange = async (id, newStatus) => {
    console.log("STATUS CHANGE TRIGGERED:", id, newStatus);

    try {
      const res = await api.put(`/complaints/${id}`, {
        status: newStatus,
      });

      console.log("UPDATE RESPONSE:", res.data);

      toast.success('Status updated successfully');

      // refresh list after update
      fetchComplaints();
    } catch (error) {
      console.log("STATUS UPDATE ERROR:", error);
      toast.error('Failed to update status');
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
      <h1 className="text-3xl font-bold mb-6">Manage Complaints</h1>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {complaints.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No complaints found
          </div>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3">Student</th>
                <th className="p-3">Room</th>
                <th className="p-3">Category</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {complaints.map((complaint) => (
                <tr key={complaint._id} className="border-b">

                  <td className="p-3">{complaint.studentName}</td>
                  <td className="p-3">{complaint.roomNumber}</td>
                  <td className="p-3">{complaint.category}</td>

                  {/* ✅ STATUS DROPDOWN */}
                  <td className="p-3">
                    <select
                      value={complaint.status}
                      onChange={(e) =>
                        handleStatusChange(complaint._id, e.target.value)
                      }
                      className="border p-1 rounded"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>

                  <td className="p-3 flex gap-2">
                    <Link to={`/admin/complaint/${complaint._id}`}>
                      <FaEye />
                    </Link>

                    <button
                      onClick={() => handleDelete(complaint._id)}
                      className="text-red-500"
                    >
                      <FaTrash />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminComplaints;