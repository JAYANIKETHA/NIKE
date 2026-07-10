import React from 'react';
import { useJobs } from '../context/JobContext';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FiltersProps {
  isMobile?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

const Filters: React.FC<FiltersProps> = ({ isMobile = false, isOpen = false, onClose }) => {
  const { filters, setFilters } = useJobs();

  const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Internship'];
  const experienceLevels = ['All', 'Entry Level', 'Mid Level', 'Senior Level', 'Executive'];

  const filterContent = (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white transition-colors duration-300">Filters</h2>
        {isMobile && onClose && (
          <button onClick={onClose} className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 transition-colors duration-300">Job Type</h3>
          <div className="space-y-2">
            {jobTypes.map((type) => (
              <label key={type} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input
                    type="radio"
                    name="jobType"
                    className="peer sr-only"
                    checked={type === 'All' ? filters.type === '' : filters.type === type}
                    onChange={() => setFilters({ type: type === 'All' ? '' : type })}
                  />
                  <div className="w-5 h-5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#1E293B] peer-checked:bg-primary-600 peer-checked:border-primary-600 transition-all duration-300 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <span className="text-slate-600 dark:text-slate-400 text-sm group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="h-px bg-slate-200 dark:bg-slate-700 w-full transition-colors duration-300" />

        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 transition-colors duration-300">Experience Level</h3>
          <div className="space-y-2">
            {experienceLevels.map((level) => (
              <label key={level} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input
                    type="radio"
                    name="experienceLevel"
                    className="peer sr-only"
                    checked={level === 'All' ? filters.experience === '' : filters.experience === level}
                    onChange={() => setFilters({ experience: level === 'All' ? '' : level })}
                  />
                  <div className="w-5 h-5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#1E293B] peer-checked:bg-primary-600 peer-checked:border-primary-600 transition-all duration-300 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <span className="text-slate-600 dark:text-slate-400 text-sm group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  {level}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white dark:bg-[#0F172A] z-50 p-6 shadow-2xl overflow-y-auto lg:hidden transition-colors duration-300 border-r border-slate-200 dark:border-slate-800"
            >
              {filterContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm sticky top-24 transition-colors duration-300">
      {filterContent}
    </div>
  );
};

export default Filters;
