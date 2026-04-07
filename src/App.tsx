import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import LandingPage from './LandingPage';
import Dashboard from './Dashboard';
import Schedule from './Schedule';
import Students from './Students';
import Resources from './Resources';
import StudentDashboard from './StudentDashboard';
import TutorProfile from './TutorProfile';

function NavigationHelper() {
  const location = useLocation();
  const isTutorArea = location.pathname === '/dashboard' || location.pathname.startsWith('/schedule') || location.pathname.startsWith('/students') || location.pathname.startsWith('/resources');
  const isStudentArea = location.pathname.startsWith('/student');
  const isProfileArea = location.pathname.startsWith('/tutor/profile');

  let linkTo = "/dashboard";
  let text = "View Tutor Dashboard";

  if (location.pathname === '/') {
    // Landing page, show link to Tutor dashboard
    linkTo = "/dashboard";
    text = "View Tutor Dashboard";
  } else if (isTutorArea) {
    // Tutor dashboard, show link to Student dashboard
    linkTo = "/student/dashboard";
    text = "View Student Dashboard";
  } else if (isStudentArea) {
     // Student dashboard, show link to Profile
    linkTo = "/tutor/profile";
    text = "View Tutor Profile";
  } else if (isProfileArea) {
    // Profile, show link to Landing page
    linkTo = "/";
    text = "View Landing Page";
  }

  // A subtle floating toggle at the bottom right corner for development purposes
  // to easily switch between the landing page and the app views.
  return (
    <div className="fixed bottom-4 right-4 z-[100]">
      <Link 
        to={linkTo}
        className="px-4 py-2 bg-slate-800 text-white rounded-full text-sm font-bold shadow-xl hover:bg-slate-700 transition"
      >
        {text}
      </Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <NavigationHelper />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          
          {/* Public Views */}
          <Route path="/tutor/profile" element={<TutorProfile />} />

          {/* Tutor Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/students" element={<Students />} />
          <Route path="/resources" element={<Resources />} />

          {/* Student Routes */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          {/* Add more student routes here as they are developed */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
