import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import PrivateRoute from './components/PrivateRoute';
import FirebaseConfigWarning from './components/FirebaseConfigWarning';
import FirebaseStatusChecker from './components/FirebaseStatusChecker';
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <FirebaseConfigWarning />
          <FirebaseStatusChecker />
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/dashboard" 
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } 
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
