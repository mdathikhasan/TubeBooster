import React, { createContext, useContext, useState, useEffect } from 'react';
import { Theme, UserProfile, AppState, ActivityLog } from '../types';

interface AppContextType extends AppState {
  toggleTheme: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  setActiveTab: (tabId: string) => void;
  addActivityLog: (type: ActivityLog['type'], title: string, details?: string) => void;
  addCredits: (amount: number) => void;
  consumeCredit: (amount: number, typeName?: keyof AppState['stats']) => boolean;
  clearActivityLogs: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialLogs: ActivityLog[] = [];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    onpointerdown; // dummy touch-safe trigger
    const stored = localStorage.getItem('yt-toolkit-theme');
    return (stored as Theme) || 'dark';
  });

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTabState] = useState('dashboard');
  const [credits, setCredits] = useState(0); // Set to 0 to match screenshot exactly
  
  const [stats, setStats] = useState({
    credits: 0,
    scripts: 0,
    thumbnails: 0,
    voiceovers: 0,
    translations: 0,
    thisMonth: 0,
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    return []; // Empty by default as seen in screenshot
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.backgroundColor = '#09090b';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#f7f9fc';
    }
    localStorage.setItem('yt-toolkit-theme', theme);
  }, [theme]);

  // Update statistics whenever credits change
  useEffect(() => {
    setStats((prev) => ({ ...prev, credits: credits }));
  }, [credits]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setActiveTab = (tabId: string) => {
    setActiveTabState(tabId);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false); // Auto close sidebar on mobile tap
    }
  };

  const addActivityLog = (type: ActivityLog['type'], title: string, details?: string) => {
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      type,
      title,
      timestamp: 'Just now',
      details,
    };
    setActivityLogs((prev) => [newLog, ...prev]);

    // Update relevant stat counter
    setStats((prev) => {
      const updated = { ...prev };
      if (type === 'script') updated.scripts += 1;
      if (type === 'thumbnail') updated.thumbnails += 1;
      if (type === 'voiceover') updated.voiceovers += 1;
      if (type === 'translation') updated.translations += 1;
      updated.thisMonth += 1;
      return updated;
    });
  };

  const addCredits = (amount: number) => {
    setCredits((prev) => prev + amount);
  };

  const consumeCredit = (amount: number, typeName?: keyof AppState['stats']): boolean => {
    if (credits < amount) return false;
    setCredits((prev) => prev - amount);
    return true;
  };

  const clearActivityLogs = () => {
    setActivityLogs([]);
  };

  const profile: UserProfile = {
    name: 'Md Athik Hasan',
    email: 'mdathikhasan136@gmail.com',
    credits: credits,
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        sidebarOpen,
        activeTab,
        profile,
        stats,
        activityLogs,
        toggleTheme,
        setSidebarOpen,
        setActiveTab,
        addActivityLog,
        addCredits,
        consumeCredit,
        clearActivityLogs,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
