
import React, { useState } from 'react';
import { JobMonitor, JobFilters } from '../types';

interface MonitorsListProps {
  monitors: JobMonitor[];
  onAdd: (url: string, platform: any, keywords: string, filters?: JobFilters) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

const MonitorsList: React.FC<MonitorsListProps> = ({ monitors, onAdd, onDelete, onToggle }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newKeywords, setNewKeywords] = useState('');
  const [platform, setPlatform] = useState<'LinkedIn' | 'Wellfound' | 'Google Search' | 'Custom'>('LinkedIn');

  const handleAdd = () => {
    if (!newKeywords) return;
    if (platform !== 'Google Search' && !newUrl) return;

    // For quick add, we assume defaults, but user can re-create with more specifics via onboarding if needed
    // or we could expand this form. For now, we use sensible defaults "Any".
    onAdd(newUrl, platform, newKeywords, { workType: 'Any', jobType: 'Any', experience: 'Any' });
    setNewUrl('');
    setNewKeywords('');
    setShowAdd(false);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">My Monitors</h1>
          <p className="text-xs text-[#F5F5DC]/50">{monitors.length} active trackers</p>
        </div>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="w-10 h-10 bg-[#F5F5DC] text-[#121212] rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </header>

      {showAdd && (
        <div className="bg-[#1a1a1a] p-5 rounded-3xl border border-[#F5F5DC]/10 mb-6 space-y-4 animate-in zoom-in-95 duration-200">
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#F5F5DC]/40 mb-1">Platform</label>
            <div className="flex flex-wrap gap-2">
              {['LinkedIn', 'Wellfound', 'Google Search', 'Custom'].map((p) => (
                <button
                  key={p}
                  onClick={() => setPlatform(p as any)}
                  className={`px-3 py-2 text-xs rounded-lg transition-all ${
                    platform === p ? 'bg-[#F5F5DC] text-[#121212] font-bold' : 'bg-[#121212] text-[#F5F5DC]/40 border border-[#F5F5DC]/10'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#F5F5DC]/40 mb-1">Keywords</label>
            <input 
              type="text" 
              value={newKeywords} 
              onChange={(e) => setNewKeywords(e.target.value)}
              placeholder="e.g. React Developer"
              className="w-full bg-[#121212] border border-[#F5F5DC]/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F5F5DC]/30 transition-colors"
            />
          </div>

          {platform !== 'Google Search' && (
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#F5F5DC]/40 mb-1">Target URL</label>
              <input 
                type="text" 
                value={newUrl} 
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-[#121212] border border-[#F5F5DC]/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F5F5DC]/30 transition-colors"
              />
            </div>
          )}
          
          <button 
            onClick={handleAdd}
            className="w-full bg-[#F5F5DC]/10 hover:bg-[#F5F5DC]/20 text-[#F5F5DC] py-3 rounded-xl font-bold transition-all"
          >
            Create Tracker
          </button>
        </div>
      )}

      <div className="space-y-4">
        {monitors.map((m) => (
          <div key={m.id} className="bg-[#1a1a1a] p-4 rounded-2xl border border-[#F5F5DC]/5 relative overflow-hidden group">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold tracking-tight uppercase ${
                    m.platform === 'LinkedIn' ? 'bg-[#0A66C2] text-white' : 
                    m.platform === 'Wellfound' ? 'bg-red-500 text-white' : 
                    m.platform === 'Google Search' ? 'bg-blue-500 text-white' :
                    'bg-[#F5F5DC]/20 text-[#F5F5DC]'
                  }`}>
                    {m.platform}
                  </span>
                  <span className="text-[10px] text-[#F5F5DC]/40">Checked {new Date(m.lastChecked).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <h3 className="font-bold text-lg">{m.keywords}</h3>
                
                {/* Display active filters */}
                <div className="flex gap-2 my-1">
                   {m.filters.workType !== 'Any' && <span className="text-[9px] bg-[#F5F5DC]/10 px-1.5 py-0.5 rounded text-[#F5F5DC]/60">{m.filters.workType}</span>}
                   {m.filters.jobType !== 'Any' && <span className="text-[9px] bg-[#F5F5DC]/10 px-1.5 py-0.5 rounded text-[#F5F5DC]/60">{m.filters.jobType}</span>}
                   {m.filters.experience !== 'Any' && <span className="text-[9px] bg-[#F5F5DC]/10 px-1.5 py-0.5 rounded text-[#F5F5DC]/60">{m.filters.experience}</span>}
                </div>

                <p className="text-xs text-[#F5F5DC]/40 truncate">{m.url || 'Searching entire web'}</p>
              </div>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => onToggle(m.id)}
                  className={`w-12 h-6 rounded-full transition-all relative ${m.isActive ? 'bg-[#F5F5DC]' : 'bg-[#121212] border border-[#F5F5DC]/20'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full transition-all ${m.isActive ? 'right-1 bg-[#121212]' : 'left-1 bg-[#F5F5DC]/40'}`}></div>
                </button>
                <button 
                  onClick={() => onDelete(m.id)}
                  className="text-red-500/50 hover:text-red-500 p-1 self-end transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MonitorsList;
