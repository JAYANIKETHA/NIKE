import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Bookmark, User, Briefcase } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import { motion } from 'framer-motion';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const { savedJobs, appliedJobs } = useJobs();
  
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Saved', path: '#', icon: Bookmark, count: savedJobs.length, action: () => alert('Saved Jobs Drawer - Coming Soon') },
    { name: 'Applied', path: '/applied', icon: Briefcase, count: appliedJobs.length },
    { name: 'Profile', path: '#', icon: User },
  ];

  const isActive = (path: string) => {
    if (path === '#') return false;
    return location.pathname === path;
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-[#0F172A] border-t border-slate-200 dark:border-slate-800 z-50 transition-colors duration-300 px-6 py-3 pb-safe">
      <div className="flex justify-between items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link 
              key={item.name} 
              to={item.path}
              onClick={item.action ? (e) => { e.preventDefault(); item.action!(); } : undefined}
              className="relative flex flex-col items-center gap-1 group"
            >
              <div className={`p-2 rounded-xl transition-colors duration-300 ${active ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'text-slate-500 dark:text-slate-400 group-hover:bg-slate-50 dark:group-hover:bg-slate-800'}`}>
                <Icon className="w-6 h-6" />
                {item.count ? (
                  <motion.span 
                    key={item.count}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute top-1 right-1 bg-purple-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white dark:border-[#0F172A] transition-colors duration-300"
                  >
                    {item.count}
                  </motion.span>
                ) : null}
              </div>
              <span className={`text-[10px] font-semibold transition-colors duration-300 ${active ? 'text-primary-600 dark:text-primary-400' : 'text-slate-500 dark:text-slate-400'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
