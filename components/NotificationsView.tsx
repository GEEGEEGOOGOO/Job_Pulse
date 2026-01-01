
import React, { useEffect } from 'react';
import { JobPosting } from '../types';

interface NotificationsViewProps {
  jobs: JobPosting[];
  onMarkRead: () => void;
}

const NotificationsView: React.FC<NotificationsViewProps> = ({ jobs, onMarkRead }) => {
  useEffect(() => {
    // Clear notifications mark when leaving or staying on view
    const timer = setTimeout(() => {
      onMarkRead();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onMarkRead]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Job Feed</h1>
          <p className="text-xs text-[#F5F5DC]/50">Latest matches for you</p>
        </div>
        {jobs.filter(j => j.isNew).length > 0 && (
          <span className="bg-[#F5F5DC] text-[#121212] px-3 py-1 rounded-full text-[10px] font-bold">
            {jobs.filter(j => j.isNew).length} NEW
          </span>
        )}
      </header>

      {jobs.length === 0 ? (
        <div className="py-20 text-center opacity-40">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p>Inbox is empty.</p>
          <p className="text-sm">New jobs will appear here as they are posted.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div 
              key={job.id} 
              className={`bg-[#1a1a1a] p-5 rounded-3xl border-l-4 transition-all ${
                job.isNew ? 'border-[#F5F5DC] translate-x-1' : 'border-[#F5F5DC]/10'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5F5DC]/10 flex items-center justify-center shrink-0 border border-[#F5F5DC]/5 overflow-hidden">
                    <img src={`https://picsum.photos/seed/${job.company}/100/100`} alt="" className="w-full h-full object-cover opacity-60" />
                  </div>
                  <div>
                    <h3 className="font-bold leading-tight">{job.title}</h3>
                    <p className="text-xs text-[#F5F5DC]/60">{job.company} • {job.location}</p>
                  </div>
                </div>
              </div>
              
              {job.summary && (
                <div className="mt-4 bg-[#121212] p-3 rounded-xl border border-[#F5F5DC]/5">
                  <p className="text-[11px] text-[#F5F5DC]/80 italic">
                    <span className="text-[#F5F5DC]/30 mr-1 font-bold">GEMINI AI:</span>
                    "{job.summary}"
                  </p>
                </div>
              )}

              <div className="mt-4 flex items-center justify-between">
                <span className="text-[10px] text-[#F5F5DC]/40 uppercase tracking-widest font-bold">
                  {new Date(job.postedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
                <a 
                  href={job.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#F5F5DC] text-[#121212] text-xs font-bold px-5 py-2 rounded-full active:scale-95 transition-transform"
                >
                  Apply Now
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsView;
