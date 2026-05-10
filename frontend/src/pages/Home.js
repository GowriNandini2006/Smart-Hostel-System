import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaClipboardCheck,
  FaBell,
  FaChartLine,
  FaUserShield,
} from 'react-icons/fa';

const Home = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  const features = [
    {
      icon: <FaClipboardCheck className="text-5xl text-blue-600" />,
      title: 'Easy Complaint Registration',
      description: 'Submit complaints with detailed descriptions and images',
    },
    {
      icon: <FaBell className="text-5xl text-green-600" />,
      title: 'Real-time Tracking',
      description: 'Track your complaint status in real-time',
    },
    {
      icon: <FaChartLine className="text-5xl text-purple-600" />,
      title: 'Analytics Dashboard',
      description: 'View comprehensive analytics and reports',
    },
    {
      icon: <FaUserShield className="text-5xl text-red-600" />,
      title: 'Secure & Reliable',
      description: 'Your data is safe with role-based access control',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Smart Hostel Complaint Management System
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Digitize hostel complaints and improve communication between students
            and administration
          </p>
          {!isAuthenticated && (
            <div className="space-x-4">
              <Link
                to="/register"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors inline-block"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-100 transition-colors inline-block border-2 border-blue-600"
              >
                Login
              </Link>
            </div>
          )}
          {isAuthenticated && (
            <Link
              to={isAdmin ? '/admin/dashboard' : '/student/dashboard'}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors inline-block"
            >
              Go to Dashboard
            </Link>
          )}
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <p className="text-gray-600">Available Anytime</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">Fast</div>
              <p className="text-gray-600">Quick Response Time</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                Secure
              </div>
              <p className="text-gray-600">Data Protection</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
