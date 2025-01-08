import { useState, useCallback } from 'react';

export function usePoints() {
  const [points, setPoints] = useState(0);

  const updatePoints = useCallback((sectionPoints: number) => {
    setPoints(prev => prev + sectionPoints);
  }, []);

  const resetPoints = useCallback(() => {
    setPoints(0);
  }, []);

  return {
    points,
    updatePoints,
    resetPoints
  };
}