import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import Home from './pages/Home';
import AppliedJobs from './pages/AppliedJobs';
import { JobProvider } from './context/JobContext';
import { AnimatePresence } from 'framer-motion';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/applied" element={<AppliedJobs />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <JobProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-white dark:bg-[#0F172A] transition-colors duration-300">
          <Toaster position="bottom-right" toastOptions={{ className: 'dark:bg-[#1E293B] dark:text-white' }} />
          <Navbar />
          <div className="flex-grow pb-16 md:pb-0">
            <AnimatedRoutes />
          </div>
          <BottomNav />
          <Footer />
        </div>
      </Router>
    </JobProvider>
  );
}

export default App;
