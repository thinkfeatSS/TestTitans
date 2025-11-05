'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface DashboardTest {
  id: string;
  categoryId: number;
  testId: number;
  categoryName: string;
  testName: string;
  questions: number;
  duration: string;
  addedAt: string;
}

interface DashboardTestsContextType {
  dashboardTests: DashboardTest[];
  addTest: (test: DashboardTest) => void;
  removeTest: (id: string) => void;
  isTestAdded: (categoryId: number, testId: number) => boolean;
}

const DashboardTestsContext = createContext<DashboardTestsContextType | undefined>(undefined);

export function DashboardTestsProvider({ children }: { children: ReactNode }) {
  const [dashboardTests, setDashboardTests] = useState<DashboardTest[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load tests from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('dashboardTests');
    if (stored) {
      try {
        setDashboardTests(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to load dashboard tests:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever tests change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('dashboardTests', JSON.stringify(dashboardTests));
    }
  }, [dashboardTests, isLoaded]);

  const addTest = (test: DashboardTest) => {
    setDashboardTests(prev => {
      // Check if test already exists
      const exists = prev.some(t => t.categoryId === test.categoryId && t.testId === test.testId);
      if (exists) return prev;
      
      return [...prev, { ...test, addedAt: new Date().toISOString() }];
    });
  };

  const removeTest = (id: string) => {
    setDashboardTests(prev => prev.filter(test => test.id !== id));
  };

  const isTestAdded = (categoryId: number, testId: number) => {
    return dashboardTests.some(test => test.categoryId === categoryId && test.testId === testId);
  };

  return (
    <DashboardTestsContext.Provider value={{ dashboardTests, addTest, removeTest, isTestAdded }}>
      {children}
    </DashboardTestsContext.Provider>
  );
}

export function useDashboardTests() {
  const context = useContext(DashboardTestsContext);
  if (context === undefined) {
    throw new Error('useDashboardTests must be used within a DashboardTestsProvider');
  }
  return context;
}
