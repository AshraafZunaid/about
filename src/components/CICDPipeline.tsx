import React from 'react';

const stages = [
  { name: 'Code', description: 'Develop features and commit to version control.' },
  { name: 'Build', description: 'Compile and package the application.' },
  { name: 'Test', description: 'Run automated tests to ensure quality.' },
  { name: 'Deploy', description: 'Release to staging or production environment.' },
  { name: 'Monitor', description: 'Observe metrics and logs for reliability.' },
];

const CICDPipeline: React.FC = () => {
  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8 text-center">CI/CD Pipeline</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          {stages.map((stage, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-32 h-32 flex items-center justify-center rounded-full bg-primary dark:bg-secondary text-white font-bold text-lg mb-2">
                {stage.name}
              </div>
              <p className="text-sm text-center max-w-[150px] text-gray-700 dark:text-gray-300">
                {stage.description}
              </p>
              {idx < stages.length - 1 && (
                <div className="hidden md:block h-0.5 w-8 bg-gray-300 dark:bg-gray-600 my-4"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CICDPipeline;