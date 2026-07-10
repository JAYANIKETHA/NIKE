import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useJobs } from '../context/JobContext';
import { jobs } from '../data/jobs';
import JobDetailsModal from '../components/JobDetailsModal';
import type { Job } from '../types';

const AppliedJobs: React.FC = () => {
  const { appliedJobs } = useJobs();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Map applied jobs state to actual job data
  const myAppliedJobs = appliedJobs.map(app => {
    const job = jobs.find(j => j.id === app.jobId);
    return { ...app, job };
  }).filter(app => app.job !== undefined) as { jobId: string, status: string, appliedAt: string, job: Job }[];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Applied':
        return <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold">Applied</span>;
      case 'Interview':
        return <span className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 px-3 py-1 rounded-full text-xs font-bold">Interview</span>;
      case 'Offer':
        return <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-3 py-1 rounded-full text-xs font-bold">Offer</span>;
      case 'Rejected':
        return <span className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 px-3 py-1 rounded-full text-xs font-bold">Rejected</span>;
      default:
        return null;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] pt-10 pb-20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 transition-colors duration-300">My Applications</h1>
          <p className="text-slate-500 dark:text-slate-400 transition-colors duration-300">Track the status of jobs you have applied for.</p>
        </div>

        {myAppliedJobs.length > 0 ? (
          <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors duration-300">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 transition-colors duration-300">
                    <th className="py-4 px-6 font-semibold text-slate-900 dark:text-slate-300">Job Role</th>
                    <th className="py-4 px-6 font-semibold text-slate-900 dark:text-slate-300">Company</th>
                    <th className="py-4 px-6 font-semibold text-slate-900 dark:text-slate-300">Applied On</th>
                    <th className="py-4 px-6 font-semibold text-slate-900 dark:text-slate-300">Status</th>
                    <th className="py-4 px-6 font-semibold text-slate-900 dark:text-slate-300 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myAppliedJobs.map((app, index) => (
                    <motion.tr 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      key={app.jobId} 
                      className="border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors duration-300 group cursor-pointer"
                      onClick={() => setSelectedJob(app.job)}
                    >
                      <td className="py-4 px-6">
                        <div className="font-semibold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                          {app.job.title}
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 transition-colors duration-300">{app.job.location}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-lg p-1.5 border border-slate-200 dark:border-slate-700 flex items-center justify-center transition-colors duration-300">
                            <img src={app.job.logoUrl} alt="" className="max-w-full max-h-full object-contain" />
                          </div>
                          <span className="font-medium text-slate-700 dark:text-slate-300 transition-colors duration-300">{app.job.company}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400">
                        {new Date(app.appliedAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6">
                        {getStatusBadge(app.status)}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button 
                          className="text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedJob(app.job);
                          }}
                        >
                          View Job
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-16 text-center border border-slate-200 dark:border-slate-700 transition-colors duration-300 shadow-sm">
            <div className="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors duration-300">
              <svg className="w-12 h-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 transition-colors duration-300">No applications yet</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8 transition-colors duration-300">
              You haven't applied to any jobs yet. Start browsing our open roles and find your next great opportunity!
            </p>
            <a href="/" className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-300 shadow-md shadow-primary-500/20">
              Browse Jobs
            </a>
          </div>
        )}
      </div>

      <JobDetailsModal
        job={selectedJob}
        isOpen={!!selectedJob}
        onClose={() => setSelectedJob(null)}
      />
    </motion.div>
  );
};

export default AppliedJobs;
