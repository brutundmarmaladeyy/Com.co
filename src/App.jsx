import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, User, Shield, UserPlus, Globe } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import LandingPage from './pages/LandingPage';
import ResidentDashboard from './pages/ResidentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import WorkerRegistration from './pages/WorkerRegistration';
import WorkerProfile from './pages/WorkerProfile';
import { AnimatePresence, motion } from 'framer-motion';

const NavLink = ({ to, icon: Icon, children, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isActive
        ? 'bg-blue-50 text-blue-600 font-medium'
        : 'text-gray-600 hover:bg-gray-50'
        }`}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </Link>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            COM.cO
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" icon={Home}>Home</NavLink>
            <NavLink to="/resident" icon={User}>Resident</NavLink>
            <NavLink to="/admin" icon={Shield}>Admin</NavLink>
            <NavLink to="/register-worker" icon={UserPlus}>Join as Pro</NavLink>

            <button
              onClick={toggleLanguage}
              className="ml-4 flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-full border border-gray-200 transition-colors"
            >
              <Globe className="w-4 h-4" />
              {language === 'en' ? 'ML' : 'EN'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-2 shadow-lg">
              <NavLink to="/" icon={Home} onClick={() => setIsOpen(false)}>Home</NavLink>
              <NavLink to="/resident" icon={User} onClick={() => setIsOpen(false)}>Resident</NavLink>
              <NavLink to="/admin" icon={Shield} onClick={() => setIsOpen(false)}>Admin</NavLink>
              <NavLink to="/register-worker" icon={UserPlus} onClick={() => setIsOpen(false)}>Join as Pro</NavLink>

              <div className="border-t border-gray-100 my-2 pt-2">
                <button
                  onClick={() => {
                    toggleLanguage();
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 w-full hover:bg-gray-50 rounded-lg"
                >
                  <Globe className="w-5 h-5" />
                  Switch to {language === 'en' ? 'Malayalam' : 'English'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pt-16">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/resident" element={<ResidentDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/register-worker" element={<WorkerRegistration />} />
            <Route path="/worker/:id" element={<WorkerProfile />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
