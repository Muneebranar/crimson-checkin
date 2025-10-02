import { createContext, useContext, ReactNode } from 'react';
import { Business, CheckInLog } from '@/types/business';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface BusinessContextType {
  businesses: Business[];
  addBusiness: (business: Omit<Business, 'id' | 'createdAt'>) => void;
  updateBusiness: (id: string, business: Partial<Business>) => void;
  deleteBusiness: (id: string) => void;
  getBusinessBySlug: (slug: string) => Business | undefined;
  logs: CheckInLog[];
  addLog: (log: Omit<CheckInLog, 'id'>) => void;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider = ({ children }: { children: ReactNode }) => {
  const [businesses, setBusinesses] = useLocalStorage<Business[]>('kiosk_businesses', [
    {
      id: 'default',
      name: 'Loyalty Rewards',
      slug: 'loyalty-rewards',
      logoUrl: '',
      rewardPoints: 150,
      createdAt: new Date().toISOString(),
    }
  ]);

  const [logs, setLogs] = useLocalStorage<CheckInLog[]>('kiosk_logs', []);

  const addBusiness = (business: Omit<Business, 'id' | 'createdAt'>) => {
    const newBusiness: Business = {
      ...business,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    setBusinesses([...businesses, newBusiness]);
  };

  const updateBusiness = (id: string, updates: Partial<Business>) => {
    setBusinesses(businesses.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const deleteBusiness = (id: string) => {
    setBusinesses(businesses.filter(b => b.id !== id));
  };

  const getBusinessBySlug = (slug: string) => {
    return businesses.find(b => b.slug === slug);
  };

  const addLog = (log: Omit<CheckInLog, 'id'>) => {
    const newLog: CheckInLog = {
      ...log,
      id: `${Date.now()}-${log.phoneNumber}`,
    };
    setLogs([newLog, ...logs]);
  };

  return (
    <BusinessContext.Provider
      value={{
        businesses,
        addBusiness,
        updateBusiness,
        deleteBusiness,
        getBusinessBySlug,
        logs,
        addLog,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

export const useBusinesses = () => {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error('useBusinesses must be used within BusinessProvider');
  }
  return context;
};
