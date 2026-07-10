import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ApplicationState, FilterState } from '../types';
import toast from 'react-hot-toast';

interface JobContextType {
  savedJobs: string[];
  appliedJobs: ApplicationState[];
  filters: FilterState;
  isDarkMode: boolean;
  toggleSaveJob: (jobId: string) => void;
  applyForJob: (jobId: string) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  toggleDarkMode: () => void;
}

const defaultFilters: FilterState = {
  search: '',
  location: '',
  type: '',
  experience: '',
};

const JobContext = createContext<JobContextType | undefined>(undefined);

export const JobProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedJobs, setSavedJobs] = useState<string[]>(() => {
    const saved = localStorage.getItem('savedJobs');
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedJobs, setAppliedJobs] = useState<ApplicationState[]>(() => {
    const applied = localStorage.getItem('appliedJobs');
    return applied ? JSON.parse(applied) : [];
  });

  const [filters, setFiltersState] = useState<FilterState>(defaultFilters);

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const dark = localStorage.getItem('isDarkMode');
    if (dark !== null) return JSON.parse(dark);
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
  }, [savedJobs]);

  useEffect(() => {
    localStorage.setItem('appliedJobs', JSON.stringify(appliedJobs));
  }, [appliedJobs]);

  useEffect(() => {
    localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev => {
      const isSaved = prev.includes(jobId);
      if (isSaved) {
        toast.success('Job removed from saved list');
        return prev.filter(id => id !== jobId);
      } else {
        toast.success('Job saved successfully!');
        return [...prev, jobId];
      }
    });
  };

  const applyForJob = (jobId: string) => {
    setAppliedJobs(prev => {
      if (prev.some(app => app.jobId === jobId)) return prev;
      toast.success('Application submitted successfully!');
      return [...prev, { jobId, status: 'Applied', appliedAt: new Date().toISOString() }];
    });
  };

  const setFilters = (newFilters: Partial<FilterState>) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }));
  };

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  return (
    <JobContext.Provider value={{ savedJobs, appliedJobs, filters, isDarkMode, toggleSaveJob, applyForJob, setFilters, toggleDarkMode }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobContext);
  if (context === undefined) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};
