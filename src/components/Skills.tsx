import React from 'react';
import { skills } from '@data/skills';

// Group skills by category for display
const grouped = skills.reduce((acc: Record<string, typeof skills>, skill) => {
  acc[skill.category] = acc[skill.category] || [];
  acc[skill.category].push(skill);
  return acc;
}, {} as Record<string, typeof skills>);

const Skills: React.FC = () => {
  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-semibold mb-8 text-center">DevOps Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="border border-gray-200 dark:border-gray-700 rounded p-4">
                <h3 className="text-xl font-bold mb-2 text-primary dark:text-secondary">
                  {category}
                </h3>
                <ul className="space-y-1">
                  {items.map((skill) => (
                    <li key={skill.name} className="pl-2 relative">
                      <span className="absolute left-0 top-1/2 transform -translate-y-1/2 h-2 w-2 bg-primary dark:bg-secondary rounded-full"></span>
                      <span className="ml-4 font-medium">{skill.name}</span> – {skill.description}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
      </div>
    </div>
  );
};

export default Skills;