import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CourseProvider } from './context/CourseContext';
import LandingPage from './features/landing/LandingPage';
import Login from './features/auth/Login';
import Register from './features/auth/Register';
import ForgotPassword from './features/auth/ForgotPassword';
import Dashboard from './features/dashboard/Dashboard';
import CourseList from './features/courses/CourseList';
import CourseDetail from './features/courses/CourseDetail';
import CourseLearn from './features/courses/CourseLearn';
import CourseQuiz from './features/courses/CourseQuiz';

// Admin Imports
import AdminLogin from './features/admin/AdminLogin';
import AdminDashboard from './features/admin/AdminDashboard';
import AdminCourses from './features/admin/AdminCourses';
import AdminModules from './features/admin/AdminModules';

// Component to protect routes
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Component to redirect if already logged in
const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

// Admin Protected Route
const ProtectedAdminRoute = ({ children }) => {
  const isAdmin = localStorage.getItem('adminLoggedIn') === 'true';
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <CourseProvider>
        <Router>
          <Routes>
            {/* Public User Routes */}
            <Route path="/" element={<LandingPage />} />

            <Route path="/login" element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } />

            <Route path="/register" element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } />

            <Route path="/forgot-password" element={
              <PublicRoute>
                <ForgotPassword />
              </PublicRoute>
            } />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            <Route path="/courses" element={
              <ProtectedRoute>
                <CourseList />
              </ProtectedRoute>
            } />

            <Route path="/courses/:courseId" element={
              <ProtectedRoute>
                <CourseDetail />
              </ProtectedRoute>
            } />

            <Route path="/courses/:courseId/learn/:moduleId" element={
              <ProtectedRoute>
                <CourseLearn />
              </ProtectedRoute>
            } />

            <Route path="/courses/:courseId/quiz" element={
              <ProtectedRoute>
                <CourseQuiz />
              </ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />

            <Route path="/admin/dashboard" element={
              <ProtectedAdminRoute>
                <AdminDashboard />
              </ProtectedAdminRoute>
            } />

            <Route path="/admin/courses" element={
              <ProtectedAdminRoute>
                <AdminCourses />
              </ProtectedAdminRoute>
            } />

            <Route path="/admin/modules" element={
              <ProtectedAdminRoute>
                <AdminModules />
              </ProtectedAdminRoute>
            } />

          </Routes>
        </Router>
      </CourseProvider>
    </AuthProvider>
  );
}

export default App;
