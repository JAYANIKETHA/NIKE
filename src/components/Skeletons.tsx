import React from 'react';

export const JobCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm animate-pulse">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-slate-200 dark:bg-slate-700" />
          <div>
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-32 mb-2" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700" />
      </div>

      <div className="flex gap-2 mb-4">
        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
      </div>

      <div className="space-y-2 mb-6">
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-700">
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
      </div>
    </div>
  );
};
