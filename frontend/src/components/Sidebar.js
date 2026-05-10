import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaHome,
  FaClipboardList,
  FaPlusCircle,
  FaChartBar,
  FaCog,
} from 'react-icons/fa';

const Sidebar = () => {
  const { isAdmin } = useAuth();
  const location = useLocation();

  const studentLinks = [
    {
      name: 'Dashboard',
      path: '/student/dashboard',
      icon: <FaHome />,
    },
    {
      name: 'My Complaints',
      path: '/student/complaints',
      icon: <FaClipboardList />,
    },
    {
      name: 'New Complaint',
      path: '/student/new-complaint',
      icon: <FaPlusCircle />,
    },
  ];

  const adminLinks = [
    {
      name: 'Dashboard',
      path: '/admin/dashboard',
      icon: <FaHome />,
    },
    {
      name: 'All Complaints',
      path: '/admin/complaints',
      icon: <FaClipboardList />,
    },
    {
      name: 'Analytics',
      path: '/admin/analytics',
      icon: <FaChartBar />,
    },
  ];

  const links = isAdmin ? adminLinks : studentLinks;

  return (
    <div className="bg-white h-screen w-64 shadow-lg fixed left-0 top-16">
      <div className="p-4">
        <nav className="space-y-2">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === link.path
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-xl">{link.icon}</span>
              <span className="font-medium">{link.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
