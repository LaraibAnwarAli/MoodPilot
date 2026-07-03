import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateMoodboard from './pages/CreateMoodboard';
import MoodboardDetails from './pages/MoodboardDetails';
import BriefGenerator from './pages/BriefGenerator';

// Dashboard layout wrapper with state control for mobile navigation
const AppLayout = ({ children }) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div class="min-h-screen flex flex-col bg-brand-darkBg text-gray-100">
      <Navbar onMobileToggle={() => setMobileSidebarOpen(!mobileSidebarOpen)} />
      <div class="flex-1 flex relative">
        <Sidebar 
          isOpen={mobileSidebarOpen} 
          onClose={() => setMobileSidebarOpen(false)} 
        />
        <main class="flex-1 overflow-x-hidden flex flex-col lg:pl-0">
          {children}
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Auth Portals */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Dashboard Panels */}
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Dashboard />
                </AppLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/create-moodboard" 
            element={
              <ProtectedRoute>
                <AppLayout>
                  <CreateMoodboard />
                </AppLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/moodboards/:id" 
            element={
              <ProtectedRoute>
                <AppLayout>
                  <MoodboardDetails />
                </AppLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/brief-generator" 
            element={
              <ProtectedRoute>
                <AppLayout>
                  <BriefGenerator />
                </AppLayout>
              </ProtectedRoute>
            } 
          />

          {/* Redirection Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
