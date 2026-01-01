
export interface JobFilters {
  workType: 'Remote' | 'Hybrid' | 'On-site' | 'Any';
  jobType: 'Full-time' | 'Contract' | 'Internship' | 'Any';
  experience: 'Entry (0-1y)' | 'Mid (1-3y)' | 'Senior (3-5y+)' | 'Any';
}

export interface JobMonitor {
  id: string;
  url: string; // Can be empty if platform is Google Search
  platform: 'LinkedIn' | 'Wellfound' | 'Google Search' | 'Custom';
  keywords: string;
  filters: JobFilters;
  isActive: boolean;
  lastChecked: number;
}

export interface JobPosting {
  id: string;
  monitorId: string;
  title: string;
  company: string;
  location: string;
  postedAt: number;
  url: string;
  isNew: boolean;
  summary?: string;
}

export type AppTab = 'dashboard' | 'monitors' | 'notifications' | 'settings';
