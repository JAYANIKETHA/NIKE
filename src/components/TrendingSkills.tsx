import React from 'react';
import { useJobs } from '../context/JobContext';
import { motion } from 'framer-motion';

const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Design Systems', 'GraphQL', 'Mobile'];

const TrendingSkills: React.FC = () => {
  const { filters, setFilters } = useJobs();

  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Trending Skills</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => {
          const isSelected = filters.search.toLowerCase().includes(skill.toLowerCase());
          
          return (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              key={skill}
              onClick={() => {
                if (isSelected) {
                  setFilters({ search: filters.search.replace(new RegExp(`\\b${skill}\\b`, 'gi'), '').trim() });
                } else {
                  setFilters({ search: filters.search ? `${filters.search} ${skill}` : skill });
                }
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isSelected
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-500/30'
                  : 'bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500'
              }`}
            >
              {skill}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default TrendingSkills;
