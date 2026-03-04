import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { Moon, Sun, LayoutDashboard, Calendar, FileText, Settings, Users, LogOut } from 'lucide-react';
import { ScheduleProvider } from './context/ScheduleContext';
import TimelineInput from './components/Schedule/TimelineInput';

import StudentDashboard from './components/Dashboard/StudentDashboard';
import AnalyticsDashboard from './components/Dashboard/AnalyticsDashboard';
import MaterialUpload from './components/AI/MaterialUpload';
import TutorDashboard from './components/Tutor/TutorDashboard';
import QuizManager from './components/Tutor/QuizManager';
import Login from './components/Auth/Login';

// Simple sidebar layout wrapper
const AppLayout = ({ children, role }) => {
  return (
    <div style={{ display: 'flex', width: '100%' }}>
      {/* Sidebar */}
      <aside style={{ width: '250px', backgroundColor: 'var(--bg-surface)', borderRight: '1px solid var(--border-color)', height: '100vh', padding: '2rem 1rem', position: 'sticky', top: 0 }}>
        <h2 className="heading-2 text-gradient" style={{ marginBottom: '2rem', paddingLeft: '1rem' }}>Study Flow</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {role === 'student' ? (
            <>
              <Link to="/student" className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none', background: 'transparent' }}><LayoutDashboard size={20} /> Dashboard</Link>
              <Link to="/student/schedule" className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none', background: 'transparent' }}><Calendar size={20} /> Schedule Setup</Link>
              <Link to="/student/analytics" className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none', background: 'transparent' }}><FileText size={20} /> Analytics</Link>
              <Link to="/student/materials" className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none', background: 'transparent' }}><Settings size={20} /> AI Features</Link>
            </>
          ) : (
            <>
              <Link to="/tutor" className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none', background: 'transparent' }}><LayoutDashboard size={20} /> Analytics</Link>
              <Link to="/tutor/students" className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none', background: 'transparent' }}><Users size={20} /> Students</Link>
            </>
          )}
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
          <Link to="/login" className="btn btn-secondary text-danger" style={{ justifyContent: 'flex-start', border: 'none', background: 'transparent', color: 'var(--danger-color)' }}><LogOut size={20} /> Log Out</Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {children}
      </div>
    </div>
  );
};

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ScheduleProvider>
      <div className="app-container">
        {/* Theme Toggle */}
        <div style={{ position: 'fixed', top: '1.5rem', right: '2rem', zIndex: 50 }}>
          <button
            onClick={toggleTheme}
            className="btn btn-secondary glass-panel"
            style={{ padding: '0.5rem', borderRadius: '50%' }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          {/* Student Routes */}
          <Route path="/student" element={<AppLayout role="student"><StudentDashboard /></AppLayout>} />
          <Route path="/student/schedule" element={<AppLayout role="student"><TimelineInput /></AppLayout>} />
          <Route path="/student/analytics" element={<AppLayout role="student"><AnalyticsDashboard /></AppLayout>} />
          <Route path="/student/materials" element={<AppLayout role="student"><MaterialUpload /></AppLayout>} />

          {/* Tutor Routes */}
          <Route path="/tutor" element={<AppLayout role="tutor"><TutorDashboard /></AppLayout>} />
          <Route path="/tutor/students" element={<AppLayout role="tutor"><QuizManager /></AppLayout>} />
        </Routes>
      </div>
    </ScheduleProvider>
  );
}

export default App;
