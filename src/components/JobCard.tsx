import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Clock, Bookmark, DollarSign } from 'lucide-react';
import type { Job } from '../types';
import { useJobs } from '../context/JobContext';

interface JobCardProps {
  job: Job;
  onClick: (job: Job) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  const { savedJobs, toggleSaveJob, appliedJobs } = useJobs();
  
  const isSaved = savedJobs.includes(job.id);
  const isApplied = appliedJobs.some(app => app.jobId === job.id);
  
  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSaveJob(job.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={() => onClick(job)}
      className="h-full flex flex-col bg-white dark:bg-[#1E293B] rounded-2xl p-6 cursor-pointer border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-primary-500/10 dark:hover:shadow-primary-900/20 transition-all duration-300 group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-slate-50 dark:bg-slate-800 p-2 flex items-center justify-center overflow-hidden flex-shrink-0 border border-slate-200 dark:border-slate-700 transition-colors duration-300">
            <img src={job.logoUrl} alt={`${job.company} logo`} className="max-w-full max-h-full object-contain" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
              {job.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 font-medium transition-colors duration-300">{job.company}</p>
          </div>
        </div>
        
        <button 
          onClick={handleSaveClick}
          className="p-2 flex-shrink-0 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-300"
          aria-label={isSaved ? "Unsave job" : "Save job"}
        >
          <Bookmark className={`w-5 h-5 transition-colors duration-300 ${isSaved ? 'fill-primary-500 text-primary-500' : 'text-slate-400 dark:text-slate-500'}`} />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-xs font-semibold transition-colors duration-300">
          <MapPin className="w-3 h-3" />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-xs font-semibold transition-colors duration-300">
          <Briefcase className="w-3 h-3" />
          {job.type}
        </span>
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-xs font-semibold transition-colors duration-300">
          <DollarSign className="w-3 h-3" />
          {job.salary}
        </span>
      </div>

      <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-6 transition-colors duration-300">
        {job.description}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium transition-colors duration-300">
          <Clock className="w-4 h-4" />
          {job.postedAt}
        </span>
        
        {isApplied ? (
          <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-3 py-1 rounded-full transition-colors duration-300">
            Applied
          </span>
        ) : (
          <span className="text-sm font-semibold text-primary-600 dark:text-primary-400 group-hover:underline transition-colors duration-300">
            View Details →
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default JobCard;
