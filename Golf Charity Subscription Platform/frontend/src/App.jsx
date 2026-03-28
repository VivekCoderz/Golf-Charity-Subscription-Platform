import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import All Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import ScoreEntry from './pages/ScoreEntry';
import Charities from './pages/Charities';
import Draws from './pages/Draws';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';

function App() {
  // Protected Route Wrapper
  const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" replace />;
  };

  return (
    <Router>
      <Routes>
        
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        {/* Protected User Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/score-entry" 
          element={
            <ProtectedRoute>
              <ScoreEntry />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/charities" 
          element={
            <ProtectedRoute>
              <Charities />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/draws" 
          element={
            <ProtectedRoute>
              <Draws />
            </ProtectedRoute>
          } 
        />

        {/* Admin Route */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          } 
        />

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;