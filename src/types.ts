export interface ActivityLog {
  id: string;
  type: 'script' | 'thumbnail' | 'voiceover' | 'translation' | 'ideation' | 'niche';
  title: string;
  timestamp: string;
  details?: string;
}

export type Theme = 'dark' | 'light';

export interface UserProfile {
  name: string;
  email: string;
  credits: number;
}

export interface AppState {
  theme: Theme;
  sidebarOpen: boolean;
  activeTab: string;
  profile: UserProfile;
  stats: {
    credits: number;
    scripts: number;
    thumbnails: number;
    voiceovers: number;
    translations: number;
    thisMonth: number;
  };
  activityLogs: ActivityLog[];
}
