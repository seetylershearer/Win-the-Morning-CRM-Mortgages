import { useState } from 'react';

interface Goal {
  id: string;
  text: string;
}

export function GoalCards() {
  const [goals, setGoals] = useState<Goal[]>(Array.from({ length: 10 }, (_, i) => ({
    id: `goal-${i + 1}`,
    text: ''
  })));

  const handleGoalChange = (id: string, text: string) => {
    setGoals(prev => prev.map(goal => 
      goal.id === id ? { ...goal, text } : goal
    ));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-lg font-medium mb-4">Top 10 Goals for the Year</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {goals.map((goal, index) => (
          <div 
            key={goal.id}
            className={`p-4 rounded-lg ${
              index % 2 === 0 
                ? 'bg-white border border-eggshellGray' 
                : 'bg-brightBlue bg-opacity-10'
            }`}
          >
            <div className="text-sm font-medium mb-2">Goal {index + 1}</div>
            <textarea
              value={goal.text}
              onChange={(e) => handleGoalChange(goal.id, e.target.value)}
              className="w-full h-24 bg-transparent border-none resize-none focus:ring-0"
              placeholder="It is a long established fact that a reader will be distracted..."
            />
          </div>
        ))}
      </div>
    </div>
  );
}