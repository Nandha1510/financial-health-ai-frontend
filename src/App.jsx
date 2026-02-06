import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import CreditScoring from "./pages/CreditScoring";
import Analytics from "./pages/Analytics";
import WorkingCapital from "./pages/WorkingCapital";
import Banking from "./pages/Banking";
import Payment from "./pages/Payment";
import Bookkeeping from "./pages/Bookkeeping";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/upload" 
            element={
              <ProtectedRoute>
                <Upload />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/credit-scoring" 
            element={
              <ProtectedRoute>
                <CreditScoring />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/analytics" 
            element={
              <ProtectedRoute>
                <Analytics />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/working-capital" 
            element={
              <ProtectedRoute>
                <WorkingCapital />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/banking" 
            element={
              <ProtectedRoute>
                <Banking />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/payment" 
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/bookkeeping" 
            element={
              <ProtectedRoute>
                <Bookkeeping />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
