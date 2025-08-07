import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, ScanResult, DashboardStats } from '../types';

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  user: User | null;
  setUser: (user: User | null) => void;
  scans: ScanResult[];
  addScan: (scan: ScanResult) => void;
  dashboardStats: DashboardStats;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [user, setUser] = useState<User | null>(null);
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const dashboardStats: DashboardStats = {
    totalScans: 15847,
    countriesCovered: 24,
    systemUptime: '99.7%',
    successRate: '78.2%'
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addScan = (scan: ScanResult) => {
    setScans(prev => [scan, ...prev]);
  };

  useEffect(() => {
    // Get initial theme from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initialTheme = savedTheme || systemTheme;
    setTheme(initialTheme as 'light' | 'dark');
  }, []);

  useEffect(() => {
    // Save theme to localStorage and apply to document
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      user,
      setUser,
      scans,
      addScan,
      dashboardStats,
      isLoading,
      setIsLoading
    }}>
      {children}
    </AppContext.Provider>
  );
};