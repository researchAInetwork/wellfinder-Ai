export interface ScanResult {
  id: string;
  status: 'success' | 'pending' | 'failed';
  location: string;
  lat: number;
  lng: number;
  depth: string;
  probability: string;
  confidence: 'High' | 'Medium' | 'Low';
  timestamp: string;
  country?: string;
  region?: string;
  accuracy?: 'High' | 'Medium' | 'Low';
  geologicalReport?: {
    formation: string;
    rockType: string;
    porosity: string;
    permeability: string;
    aquiferType: string;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  apiKey?: string;
  scans: ScanResult[];
}

export interface DashboardStats {
  totalScans: number;
  countriesCovered: number;
  systemUptime: string;
  successRate: string;
}

export interface AnalyticsData {
  dailyScans: Array<{ date: string; scans: number }>;
  regionSuccess: Array<{ region: string; successRate: number }>;
  topLocations: Array<{ location: string; successRate: number; scans: number }>;
}