import React, { useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Hero from './components/Hero';
import Header from './components/Header';
import AboutSection from './components/AboutSection';
import RegistrationForm from './components/RegistrationForm';
import LoginPage from './components/LoginPage';
import ResponseDashboard from './components/ResponseDashboard';
import Footer from './components/Footer';

const LandingPage = () => {
  return (
    <>
      <Header />
      <Hero />
      <AboutSection />
      <RegistrationForm />
      <Footer />
    </>
  );
};

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem('nec_auth') === 'true';

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/response'); // Redirect to login if accessing protected route directly
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;
  return children;
};

const App = () => {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/response" element={<LoginPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <ResponseDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;
