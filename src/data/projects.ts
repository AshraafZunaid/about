import { Project } from '@app-types/index';

export const projects: Project[] = [
  {
    id: 'ai-release-governance',
    title: 'AI-assisted Release Governance',
    description:
      'Created branching, promotion and governance patterns for spec-driven AI development so teams can trace requirements, implementation, validation and release.',
    tags: ['MCP', 'GitHub', 'Azure DevOps', 'Release Strategy'],
    repoLink: 'https://github.com/AshraafZunaid',
    liveLink: '',
    caseStudy:
      'Designed release controls, environment promotion models, onboarding guidance and safe usage patterns for engineering teams adopting AI-assisted delivery workflows.',
  },
  {
    id: 'github-migration-factory',
    title: 'Azure DevOps to GitHub Migration Factory',
    description:
      'Designed repository structures, GitHub organization setup, branch protections, Actions runners, secrets strategy and onboarding for 15+ application teams.',
    tags: ['GitHub Actions', 'Azure DevOps', 'CI/CD', 'Governance'],
    repoLink: 'https://github.com/AshraafZunaid',
    liveLink: '',
    caseStudy:
      'Standardized CI/CD templates and migration practices for IIS, Azure PaaS and container workloads, reducing repeated release design effort by 45%.',
  },
  {
    id: 'azure-finops-automation',
    title: 'Enterprise Azure FinOps Automation',
    description:
      'Reduced avoidable cloud waste using tagging standards, cleanup automation, finance reporting and one-click optimization workflows.',
    tags: ['Azure', 'FinOps', 'PowerShell', 'Power BI'],
    repoLink: 'https://github.com/AshraafZunaid',
    liveLink: '',
    caseStudy:
      'Optimized resources across 80 Azure subscriptions, identified unused workloads and helped achieve approximately $50K in hard savings.',
  },
];
