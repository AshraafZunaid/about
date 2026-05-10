import React from 'react';
import { timeline } from '@data/timeline';

const Timeline: React.FC = () => {
  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8 text-center">Career Timeline</h2>
        <div className="relative pl-6 ml-6 border-l border-gray-200 dark:border-gray-700">
          {timeline.map((event, idx) => (
            <div key={idx} className="mb-8 relative">
              <div className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-primary dark:bg-secondary"></div>
              <h3 className="text-lg font-semibold mb-1">{event.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{event.date}</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{event.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;