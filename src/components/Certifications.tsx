import React from 'react';
import { certifications } from '@data/certifications';

const Certifications: React.FC = () => {
  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8 text-center">Certifications</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <div key={cert.name} className="border border-gray-200 dark:border-gray-700 p-4 rounded shadow-sm">
              <h3 className="font-bold text-lg mb-1">{cert.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{cert.issuer}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{cert.date}</p>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-sm"
                >
                  View Certificate
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;