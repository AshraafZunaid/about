import React from 'react';
import personalData from '@data/personalData';

const About: React.FC = () => {
  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-shrink-0">
          <img
            src={personalData.photo}
            alt={personalData.name}
            className="w-40 h-40 rounded-full object-cover border-4 border-primary"
          />
        </div>
        <div>
          <h2 className="text-3xl font-semibold mb-4">About Me</h2>
          <p className="text-lg leading-relaxed">
            {personalData.about}
          </p>
          <div className="mt-4 space-x-4">
            <a
              href={personalData.github}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={personalData.linkedin}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="text-primary hover:underline"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = `mailto:${personalData.email}`;
              }}
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;