import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface PointsState {
  winMorning: number;
  dailyTalks: number;
  personalBrand: number;
  businessActivity: number;
  thankYouCards: number;
}

interface PointsContextType {
  points: PointsState & { total: number };
  updatePoints: (section: keyof PointsState, value: number) => void;
  resetPoints: () => void;
}

const PointsContext = createContext<PointsContextType | null>(null);

const initialPoints: PointsState & { total: number } = {
  winMorning: 0,
  dailyTalks: 0,
  personalBrand: 0,
  businessActivity: 0,
  thankYouCards: 0,
  total: 0
};

export function PointsProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState(initialPoints);

  const calculateTotal = (newPoints: PointsState): number => {
    // Sum all point values as whole numbers or fractions
    return Object.values(newPoints).reduce((sum, value) => {
      // Convert decimal to fraction if needed
      const pointValue = Number.isInteger(value) ? value : value;
      return sum + pointValue;
    }, 0);
  };

  const updatePoints = useCallback((
    section: keyof PointsState, 
    value: number
  ) => {
    setPoints(prev => {
      const newPoints = {
        ...prev,
        [section]: value
      };
      
      // Calculate total points
      const total = calculateTotal(newPoints);
      
      return {
        ...newPoints,
        total
      };
    });
  }, []);

  const resetPoints = useCallback(() => {
    setPoints(initialPoints);
  }, []);

  return (
    <PointsContext.Provider value={{ points, updatePoints, resetPoints }}>
      {children}
    </PointsContext.Provider>
  );
}

export function usePoints() {
  const context = useContext(PointsContext);
  if (!context) {
    throw new Error('usePoints must be used within a PointsProvider');
  }
  return context;
}