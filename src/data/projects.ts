import { Project } from '@app-types/index';

export const projects: Project[] = [
  {
    id: 'ai-release-governance',
    title: 'AI-assisted Release Governance',
    category: 'Platform Engineering',
    description:
      'Created branching, promotion and governance patterns for spec-driven AI development so teams can trace requirements, implementation, validation and release.',
    tags: ['GitHub', 'Azure DevOps', 'MCP', 'YAML', 'Policy'],
    repoLink: 'https://github.com/AshraafZunaid',
    liveLink: '',
    caseStudy:
      'Designed release controls, environment promotion models, onboarding guidance and safe usage patterns for engineering teams adopting AI-assisted delivery workflows.',
  },
  {
    id: 'github-migration-factory',
    title: 'Azure DevOps to GitHub Migration Factory',
    category: 'CI/CD Modernization',
    description:
      'Designed repository structure, Actions runner strategy, branch protections, secrets management and onboarding patterns for 15+ teams.',
    tags: ['GitHub Actions', 'Azure', 'Runners', 'Secrets', 'Templates'],
    repoLink: 'https://github.com/AshraafZunaid',
    liveLink: '',
    caseStudy:
      'Standardized CI/CD templates and migration practices for IIS, Azure PaaS and container workloads, reducing repeated release design effort by 45%.',
  },
  {
    id: 'azure-finops-automation',
    title: 'Enterprise Azure FinOps Automation',
    category: 'Cloud Governance',
    description:
      'Reduced avoidable cloud waste using tagging standards, cleanup automation, finance reporting and one-click optimization workflows.',
    tags: ['Azure', 'PowerShell', 'Power BI', 'Azure CLI', 'Runbooks'],
    repoLink: 'https://github.com/AshraafZunaid',
    liveLink: '',
    caseStudy:
      'Optimized resources across 80 Azure subscriptions, identified unused workloads and helped achieve approximately $50K in hard savings.',
  },
  {
    id: 'quality-gate-operating-model',
    title: 'Quality Gate Operating Model',
    category: 'Secure Delivery',
    description:
      'Administered SonarQube projects, quality profiles, Checkmarx integrations and policy adoption across active repositories.',
    tags: ['SonarQube', 'Checkmarx', 'CI/CD', 'Quality Gates'],
    repoLink: 'https://github.com/AshraafZunaid',
    liveLink: '',
  },
  {
    id: 'production-observability-system',
    title: 'Production Observability System',
    category: 'SRE',
    description:
      'Implemented New Relic browser monitoring, telemetry, release dashboards and alerting practices that reduced production issue triage time.',
    tags: ['New Relic', 'Azure Monitor', 'Splunk', 'KQL'],
    repoLink: 'https://github.com/AshraafZunaid',
    liveLink: '',
  },
  {
    id: 'self-healing-operations',
    title: 'Self-healing Operations Automation',
    category: 'Operations',
    description:
      'Built operational automation patterns that analyze failures, support RCA reporting and trigger remediation across Azure and infrastructure estates.',
    tags: ['Azure Autoamtion', 'Windows Server Automation', 'PowerShell', 'REST APIs', 'PowerApps', 'Power Automate', 'Chatbots'],
    repoLink: 'https://github.com/AshraafZunaid',
    liveLink: '',
    cases: [
      {
        title: 'Azure Automation Runbooks and Power Apps',
        description:
          'Built Automation Runbook solutions to automate operations, analysis, RCA reports and auto-heal alerts.',
        tags: ['Azure Runbooks', 'Logic Apps', 'Function Apps', 'Azure Data Factory'],
      },
      {
        title: 'Log Analyzer and Healer',
        description:
          'Built Scripts to identify SCCM deployment issues, VM and application health automations to diagnose causes and remediate failures with minimal manual intervention.',
        tags: ['SCCM', 'SCOM', 'PowerShell', 'REST APIs'],
      },
    ],
  },
];
