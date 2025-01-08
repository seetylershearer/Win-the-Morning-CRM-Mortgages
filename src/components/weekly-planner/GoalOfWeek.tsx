import { useState } from 'react';

export function GoalOfWeek() {
  const [goal, setGoal] = useState('');

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-lg font-medium mb-4">Goal of the Week</h2>
      <textarea
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        className="w-full h-32 p-4 border rounded-lg resize-none focus:ring-1 focus:ring-brightBlue"
        placeholder="If you were to accomplish one thing this week what would that be and why? How are you going to do it? Who is going to help? What is needed to make it happen?"
      />
    </div>
  );
}