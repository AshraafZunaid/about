import React from 'react';

const architectures = [
  {
    title: 'Azure Platform Governance',
    description:
      'Governance patterns across Azure subscriptions using RBAC reviews, tagging standards, cost hygiene, Azure Policy and operational reporting.',
    icons: ['azure', 'policy'],
  },
  {
    title: 'GitHub Actions Release Platform',
    description:
      'Reusable CI/CD templates for IIS, Azure PaaS and container workloads with secure secrets, branch protections and promotion controls.',
    icons: ['github', 'azure'],
  },
  {
    title: 'Observability Control Plane',
    description:
      'New Relic, Azure Monitor, Splunk, dashboards and alert policies aligned to production triage, release insight and reliability signals.',
    icons: ['sre', 'kql'],
  },
];

const CloudCards: React.FC = () => {
  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8 text-center">Cloud Architectures</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {architectures.map((arch, idx) => (
            <div key={idx} className="border border-gray-200 dark:border-gray-700 rounded p-4 shadow-sm">
              <h3 className="text-xl font-semibold mb-2">{arch.title}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">{arch.description}</p>
              <div className="flex space-x-2">
                {arch.icons.map((icon) => (
                  <span key={icon} className="inline-block text-lg" aria-hidden>
                    {icon.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CloudCards;
