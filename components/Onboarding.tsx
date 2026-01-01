
import React, { useState } from 'react';
import { JobMonitor, JobFilters } from '../types';

interface OnboardingProps {
  onComplete: (monitors: JobMonitor[]) => void;
}

interface FilterButtonProps {
  active: boolean;
  label: string;
  onClick: () => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({ active, label, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
      active 
        ? 'bg-[#F5F5DC] text-[#121212] border-[#F5F5DC]' 
        : 'bg-[#1a1a1a] text-[#F5F5DC]/40 border-[#F5F5DC]/10'
    }`}
  >
    {label}
  </button>
);

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [keywords, setKeywords] = useState('');
  
  // Filters State
  const [filters, setFilters] = useState<JobFilters>({
    workType: 'Remote', // Default to Remote for Global reach
    jobType: 'Any',
    experience: 'Any'
  });

  const [useGoogle, setUseGoogle] = useState(true);
  const [customUrls, setCustomUrls] = useState<string[]>([]);
  const [currentUrl, setCurrentUrl] = useState('');

  const handleAddUrl = () => {
    if (currentUrl) {
      setCustomUrls([...customUrls, currentUrl]);
      setCurrentUrl('');
    }
  };

  const handleFinish = () => {
    const newMonitors: JobMonitor[] = [];
    const timestamp = Date.now();

    // Add Google Search Monitor
    if (useGoogle) {
      newMonitors.push({
        id: `m-${timestamp}-google`,
        url: '',
        platform: 'Google Search',
        keywords: keywords,
        filters: filters,
        isActive: true,
        lastChecked: timestamp
      });
    }

    // Add Custom URL Monitors
    customUrls.forEach((url, idx) => {
      let platform: 'LinkedIn' | 'Wellfound' | 'Custom' = 'Custom';
      if (url.includes('linkedin.com')) platform = 'LinkedIn';
      else if (url.includes('wellfound.com') || url.includes('angel.co')) platform = 'Wellfound';

      newMonitors.push({
        id: `m-${timestamp}-${idx}`,
        url: url,
        platform: platform,
        keywords: keywords,
        filters: filters,
        isActive: true,
        lastChecked: timestamp
      });
    });

    onComplete(newMonitors);
  };

  return (
    <div className="flex flex-col h-full bg-[#121212] p-6 animate-in fade-in duration-700">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        
        {/* Step 1: Keywords */}
        {step === 1 && (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-[#F5F5DC] leading-tight">Global Job <br/>Hunter</h1>
              <p className="text-[#F5F5DC]/50">Enter the role you want (e.g. Frontend Intern).</p>
            </div>
            
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. React Native Engineer"
              className="w-full bg-transparent border-b-2 border-[#F5F5DC]/20 py-4 text-2xl text-[#F5F5DC] placeholder-[#F5F5DC]/20 focus:outline-none focus:border-[#F5F5DC] transition-colors"
              autoFocus
            />

            <button
              onClick={() => keywords.length > 2 && setStep(2)}
              disabled={keywords.length <= 2}
              className={`w-full py-4 rounded-full font-bold text-lg transition-all ${
                keywords.length > 2 
                  ? 'bg-[#F5F5DC] text-[#121212] shadow-lg shadow-[#F5F5DC]/10' 
                  : 'bg-[#1a1a1a] text-[#F5F5DC]/20 cursor-not-allowed'
              }`}
            >
              Next
            </button>
          </div>
        )}

        {/* Step 2: Filters */}
        {step === 2 && (
          <div className="space-y-8 animate-in slide-in-from-right duration-500">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-[#F5F5DC]">Strict Filters</h1>
              <p className="text-[#F5F5DC]/50">We will verify the JD against these.</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-xs uppercase tracking-widest text-[#F5F5DC]/40 font-bold block mb-3">Work Mode</label>
                <div className="flex flex-wrap gap-2">
                  {['Remote', 'Hybrid', 'On-site', 'Any'].map(opt => (
                    <FilterButton 
                      key={opt} 
                      label={opt} 
                      active={filters.workType === opt}
                      onClick={() => setFilters({...filters, workType: opt as any})} 
                    />
                  ))}
                </div>
                {filters.workType === 'Remote' && (
                  <p className="text-[10px] text-green-500 mt-2 font-medium">✓ Will search Worldwide / Global</p>
                )}
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-[#F5F5DC]/40 font-bold block mb-3">Job Type</label>
                <div className="flex flex-wrap gap-2">
                  {['Full-time', 'Contract', 'Internship', 'Any'].map(opt => (
                    <FilterButton 
                      key={opt} 
                      label={opt} 
                      active={filters.jobType === opt}
                      onClick={() => setFilters({...filters, jobType: opt as any})} 
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-[#F5F5DC]/40 font-bold block mb-3">Experience</label>
                <div className="flex flex-wrap gap-2">
                  {['Entry (0-1y)', 'Mid (1-3y)', 'Senior (3-5y+)', 'Any'].map(opt => (
                    <FilterButton 
                      key={opt} 
                      label={opt} 
                      active={filters.experience === opt}
                      onClick={() => setFilters({...filters, experience: opt as any})} 
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex gap-4">
              <button onClick={() => setStep(1)} className="flex-1 py-4 text-[#F5F5DC]/40">Back</button>
              <button
                onClick={() => setStep(3)}
                className="flex-[2] bg-[#F5F5DC] text-[#121212] py-4 rounded-full font-bold shadow-lg shadow-[#F5F5DC]/10"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Sources */}
        {step === 3 && (
          <div className="space-y-8 animate-in slide-in-from-right duration-500">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-[#F5F5DC]">Global Search</h1>
              <p className="text-[#F5F5DC]/50">We scan the entire internet.</p>
            </div>

            <div className="space-y-4">
              <div 
                onClick={() => setUseGoogle(!useGoogle)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  useGoogle 
                    ? 'bg-[#F5F5DC]/10 border-[#F5F5DC]' 
                    : 'bg-[#1a1a1a] border-[#F5F5DC]/10'
                }`}
              >
                <div>
                  <h3 className="font-bold text-lg">Internet Wide Search</h3>
                  <p className="text-xs text-[#F5F5DC]/60">Finds ATS links (Greenhouse, Lever) & Company pages</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  useGoogle ? 'border-[#F5F5DC] bg-[#F5F5DC]' : 'border-[#F5F5DC]/30'
                }`}>
                  {useGoogle && <svg className="w-4 h-4 text-[#121212]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs uppercase tracking-widest text-[#F5F5DC]/40 font-bold">Monitor Specific URL (Optional)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={currentUrl}
                    onChange={(e) => setCurrentUrl(e.target.value)}
                    placeholder="e.g. specific company career page"
                    className="flex-1 bg-[#1a1a1a] border border-[#F5F5DC]/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F5F5DC]/30"
                  />
                  <button 
                    onClick={handleAddUrl}
                    disabled={!currentUrl}
                    className="bg-[#1a1a1a] border border-[#F5F5DC]/10 text-[#F5F5DC] px-4 rounded-xl font-bold disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 flex gap-4">
              <button onClick={() => setStep(2)} className="flex-1 py-4 text-[#F5F5DC]/40">Back</button>
              <button
                onClick={handleFinish}
                className="flex-[2] bg-[#F5F5DC] text-[#121212] py-4 rounded-full font-bold shadow-lg shadow-[#F5F5DC]/10"
              >
                Start Hunting
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
