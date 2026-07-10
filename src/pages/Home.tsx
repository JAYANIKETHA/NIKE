import React, { useState, useEffect } from 'react';
import { useJobs } from '../context/JobContext';
import { jobs } from '../data/jobs';
import type { Job } from '../types';
import Hero from '../components/Hero';
import JobCard from '../components/JobCard';
import Filters from '../components/Filters';
import JobDetailsModal from '../components/JobDetailsModal';
import { JobCardSkeleton } from '../components/Skeletons';
import FeaturedCompanies from '../components/FeaturedCompanies';
import TrendingSkills from '../components/TrendingSkills';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';

const Home: React.FC = () => {
  const { filters } = useJobs();
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    
    // Simulate network delay
    const timer = setTimeout(() => {
      let result = [...jobs];

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        result = result.filter(job => 
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.tags.some(tag => tag.toLowerCase().includes(searchLower))
        );
      }

      if (filters.location) {
        const locLower = filters.location.toLowerCase();
        result = result.filter(job => job.location.toLowerCase().includes(locLower));
      }

      if (filters.type) {
        result = result.filter(job => job.type === filters.type);
      }

      if (filters.experience) {
        result = result.filter(job => job.experience === filters.experience);
      }

      setFilteredJobs(result);
      setIsLoading(false);
    }, 600); 

    return () => clearTimeout(timer);
  }, [filters]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] transition-colors duration-300 pb-20 md:pb-0"
    >
      <Hero />
      <FeaturedCompanies />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Drawer */}
          <Filters isMobile isOpen={isMobileFiltersOpen} onClose={() => setIsMobileFiltersOpen(false)} />

          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:w-1/4">
            <Filters />
          </aside>

          {/* Main Content */}
          <div className="w-full lg:w-3/4">
            <TrendingSkills />
            
            <div className="mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                  Recommended Jobs
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-300">
                  {isLoading ? 'Searching...' : `Showing ${filteredJobs.length} results`}
                </p>
              </div>
              <button 
                onClick={() => setIsMobileFiltersOpen(true)}
                className="lg:hidden flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-300 font-medium transition-colors duration-300 w-full sm:w-auto shadow-sm"
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <JobCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {filteredJobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onClick={() => setSelectedJob(job)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-700 shadow-sm transition-colors duration-300">
                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
                  <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 transition-colors duration-300">No jobs found</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto transition-colors duration-300">
                  We couldn't find any jobs matching your current filters. Try adjusting your search criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <JobDetailsModal
        job={selectedJob}
        isOpen={!!selectedJob}
        onClose={() => setSelectedJob(null)}
      />
    </motion.div>
  );
};

export default Home;
