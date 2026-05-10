import React from 'react';
import personalData from '@data/personalData';

const Hero: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-primary to-secondary text-center text-white dark:from-gray-800 dark:to-gray-900">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">Hi, I'm {personalData.name}</h1>
      <h2 className="text-2xl md:text-4xl font-semibold mb-2">{personalData.title}</h2>
      <p className="max-w-xl mx-auto mb-6 px-4">
        {personalData.tagline}
      </p>
      <a
        href="#about"
        className="px-6 py-3 bg-white text-primary font-medium rounded shadow hover:bg-gray-100 transition-colors"
      >
        Learn More
      </a>
    </div>
  );
};

export default Hero;