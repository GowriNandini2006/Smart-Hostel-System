import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import PrivateRoute from './components/PrivateRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/student/StudentDashboard';
import NewComplaint from './pages/student/NewComplaint';
import StudentComplaints from './pages/student/StudentComplaints';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminComplaints from './pages/admin/AdminComplaints';
import Analytics from './pages/admin/Analytics';
import ComplaintDetails from './pages/ComplaintDetails';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Student Routes */}
            <Route
              path="/student/*"
              element={
                <PrivateRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64 mt-16">
                      <Routes>
                        <Route path="dashboard" element={<StudentDashboard />} />
                        <Route path="complaints" element={<StudentComplaints />} />
                        <Route path="new-complaint" element={<NewComplaint />} />
                        <Route path="complaint/:id" element={<ComplaintDetails />} />
                        <Route path="*" element={<Navigate to="/student/dashboard" />} />
                      </Routes>
                    </div>
                  </div>
                </PrivateRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/*"
              element={
                <PrivateRoute adminOnly={true}>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64 mt-16">
                      <Routes>
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="complaints" element={<AdminComplaints />} />
                        <Route path="analytics" element={<Analytics />} />
                        <Route path="complaint/:id" element={<ComplaintDetails />} />
                        <Route path="*" element={<Navigate to="/admin/dashboard" />} />
                      </Routes>
                    </div>
                  </div>
                </PrivateRoute>
              }
            />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>

          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
