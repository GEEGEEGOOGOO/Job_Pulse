
import React from 'react';
import { JobPosting, JobMonitor } from '../types';

interface DashboardProps {
  jobs: JobPosting[];
  isScanning: boolean;
  onScanNow: () => void;
  monitors?: JobMonitor[];
}

const Dashboard: React.FC<DashboardProps> = ({ jobs, isScanning, onScanNow, monitors = [] }) => {
  const newJobsCount = jobs.filter(j => j.isNew).length;
  const activeMonitor = monitors.find(m => m.isActive);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-6">
        <h1 className="text-3xl font-bold mb-1">Job Pulse</h1>
        <p className="text-[#F5F5DC]/60 text-sm">Strict Notification Platform</p>
      </header>

      {/* Active Criteria Card */}
      {activeMonitor && (
        <div className="bg-[#1a1a1a] p-5 rounded-3xl border border-[#F5F5DC]/10 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-[#F5F5DC]/40 font-bold mb-3">Currently Hunting For</p>
          <h2 className="text-xl font-bold mb-4">"{activeMonitor.keywords}"</h2>
          
          <div className="flex flex-wrap gap-2">
            <span className="bg-[#F5F5DC]/10 text-[#F5F5DC] px-3 py-1.5 rounded-lg text-xs font-bold border border-[#F5F5DC]/10 flex items-center gap-1">
              {activeMonitor.filters.workType === 'Any' ? 'Any Location' : activeMonitor.filters.workType}
            </span>
            <span className="bg-[#F5F5DC]/10 text-[#F5F5DC] px-3 py-1.5 rounded-lg text-xs font-bold border border-[#F5F5DC]/10 flex items-center gap-1">
              {activeMonitor.filters.experience === 'Any' ? 'Any XP' : activeMonitor.filters.experience}
            </span>
             <span className="bg-[#F5F5DC]/10 text-[#F5F5DC] px-3 py-1.5 rounded-lg text-xs font-bold border border-[#F5F5DC]/10 flex items-center gap-1">
              {activeMonitor.filters.jobType === 'Any' ? 'Any Type' : activeMonitor.filters.jobType}
            </span>
          </div>
          <div className="mt-4 pt-4 border-t border-[#F5F5DC]/5 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <p className="text-[10px] text-[#F5F5DC]/50">Filtering thousands of jobs in background...</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-[#1a1a1a] p-4 rounded-2xl border border-[#F5F5DC]/5">
          <p className="text-[#F5F5DC]/40 text-xs uppercase font-semibold tracking-wider">Perfect Matches</p>
          <p className="text-4xl font-bold mt-2">{newJobsCount}</p>
        </div>
        <button 
          onClick={onScanNow}
          disabled={isScanning}
          className={`rounded-2xl border flex flex-col items-center justify-center p-4 transition-all active:scale-95 ${
            isScanning 
              ? 'bg-[#1a1a1a] border-[#F5F5DC]/10 opacity-50' 
              : 'bg-[#F5F5DC] text-[#121212] border-[#F5F5DC]'
          }`}
        >
          {isScanning ? (
            <div className="w-6 h-6 border-2 border-[#F5F5DC] border-t-transparent rounded-full animate-spin mb-2"></div>
          ) : (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          )}
          <span className="text-xs font-bold">{isScanning ? 'Scanning...' : 'Force Scan'}</span>
        </button>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          Match History
        </h2>
        
        {jobs.length === 0 ? (
          <div className="bg-[#1a1a1a]/50 border border-dashed border-[#F5F5DC]/10 rounded-2xl py-12 flex flex-col items-center justify-center text-[#F5F5DC]/40">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p>No perfect matches yet.</p>
            <p className="text-xs mt-1">We are discarding irrelevant jobs.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.slice(0, 3).map((job) => (
              <div key={job.id} className="bg-[#1a1a1a] p-4 rounded-2xl border border-[#F5F5DC]/5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F5F5DC]/5 flex items-center justify-center text-xl overflow-hidden shrink-0">
                  <img src={`https://picsum.photos/seed/${job.company}/100/100`} alt={job.company} className="w-full h-full object-cover opacity-50" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate">{job.title}</h3>
                  <p className="text-xs text-[#F5F5DC]/60">{job.company}</p>
                  <p className="text-[10px] text-[#F5F5DC]/40 mt-1">{new Date(job.postedAt).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
