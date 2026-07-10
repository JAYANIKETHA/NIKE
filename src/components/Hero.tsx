import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const { setFilters } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ search: searchTerm, location });
  };

  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#0F172A] pt-16 pb-16 lg:pt-24 lg:pb-20 transition-colors duration-300">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary-600/10 dark:bg-primary-600/20 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 dark:bg-purple-600/20 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 transition-colors duration-300">
            Find your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600 dark:from-primary-400 dark:to-purple-400">dream job</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 transition-colors duration-300">
            Discover thousands of job opportunities with top companies and fast-growing startups.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSearch}
          className="max-w-4xl mx-auto bg-white dark:bg-[#1E293B] p-2 rounded-2xl md:rounded-full shadow-lg dark:shadow-none border border-slate-200 dark:border-slate-700 focus-within:ring-4 focus-within:ring-primary-500/20 flex flex-col md:flex-row items-center gap-2 transition-colors duration-300"
        >
          <div className="flex-1 flex items-center w-full px-4 py-3 md:py-3 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700 transition-colors duration-300">
            <Search className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="Job title, keywords, or company"
              className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex-1 flex items-center w-full px-4 py-3 md:py-3">
            <MapPin className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="City, state, or remote"
              className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none text-base"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full md:w-auto bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl md:rounded-full text-base font-semibold transition-colors shadow-md shadow-primary-500/30 md:ml-2 mt-2 md:mt-0"
          >
            Search Jobs
          </button>
        </motion.form>
      </div>
    </div>
  );
};

export default Hero;
