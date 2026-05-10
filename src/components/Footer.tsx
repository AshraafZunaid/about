import React from 'react';
import personalData from '@data/personalData';

const Footer: React.FC = () => {
  return (
    <footer className="py-6 bg-gray-100 dark:bg-gray-800 text-center text-sm">
      <div className="max-w-5xl mx-auto px-4">
        <p className="mb-2">&copy; {new Date().getFullYear()} {personalData.name}. All rights reserved.</p>
        <div className="space-x-3">
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            GitHub
          </a>
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;