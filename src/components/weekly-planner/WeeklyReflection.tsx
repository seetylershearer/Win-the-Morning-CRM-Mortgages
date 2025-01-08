interface CategoryContent {
  title: string;
  intro: string;
  questions: string[];
}

const categories: CategoryContent[] = [
  {
    title: 'Faith',
    intro: 'Faith grows strongest in the quiet moments of reflection and action.',
    questions: [
      'What scripture or faith-based text can I study this week to deepen my spiritual understanding?',
      'How can I serve someone this week to reflect Christlike love in action?',
      'What is one area of my spiritual life that feels neglected, and how can I nurture it this week?',
      'How can I intentionally bring God into my decision-making process this week?',
      'What daily habit can I adopt this week to strengthen my relationship with my Savior?'
    ]
  },
  {
    title: 'Family',
    intro: 'Investing in family is like planting seeds for future joy and strength.',
    questions: [
      'What is one way I can create a meaningful memory with my family this week?',
      'How can I show each family member that they are valued and loved this week?',
      'What small change can I make to improve the quality of our family time?',
      'Is there a conversation I\'ve been meaning to have with a family member to deepen our connection?',
      'How can I intentionally model kindness and patience in my household this week?'
    ]
  },
  {
    title: 'Fitness',
    intro: 'Taking care of my body is an act of gratitude for the life I\'ve been given.',
    questions: [
      'What one physical activity will challenge me this week while honoring my current fitness level?',
      'How can I intentionally improve my nutrition this week to fuel my body and mind?',
      'What milestone in my fitness journey can I celebrate or set for myself this week?',
      'How can I incorporate rest and recovery into my fitness plan this week to support growth?',
      'What time each day can I dedicate to a movement that energizes and motivates me?'
    ]
  },
  {
    title: 'Financial',
    intro: 'Every dollar I manage well today builds the foundation for my future freedom.',
    questions: [
      'What is one financial habit I can practice this week to get closer to my long-term goals?',
      'How can I save or allocate money more intentionally this week?',
      'What is one unnecessary expense I can cut to make room for something more meaningful?',
      'How can I invest time this week to learn more about growing my finances (e.g., books, podcasts, mentors)?',
      'What financial milestone or win from this week can I celebrate to stay motivated?'
    ]
  }
];

export function WeeklyReflection() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-medium mb-4">This Week reflect on your week and what you want to accomplish</h2>
      <div className="space-y-8">
        {categories.map(category => (
          <div key={category.title} className="space-y-4">
            <div>
              <h3 className="font-medium text-lg">Goal for {category.title} this week</h3>
              <p className="text-warmGray mt-1 italic">{category.intro}</p>
            </div>
            <textarea
              className="w-full h-48 p-4 border rounded-lg resize-none focus:ring-1 focus:ring-brightBlue"
              placeholder={category.questions.join('\n\n')}
            />
          </div>
        ))}
      </div>
    </div>
  );
}