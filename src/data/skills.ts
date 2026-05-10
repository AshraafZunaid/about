import { Skill } from '@app-types/index';

// Define skills grouped by category. Add more skills as needed.
export const skills: Skill[] = [
  { name: 'Microsoft Azure', category: 'Cloud & Platform Engineering', description: 'Azure PaaS/IaaS, AKS, Container Apps, App Services, Functions, Automation, Monitor, Log Analytics, RBAC and Azure Policy.' },
  { name: 'GitHub Actions', category: 'SRE, DevOps & Release Engineering', description: 'Reusable CI/CD patterns, deployment governance, environment promotion and release strategy.' },
  { name: 'Azure DevOps Pipelines', category: 'SRE, DevOps & Release Engineering', description: 'YAML pipeline architecture, release workflows, branching strategy and pull request policy design.' },
  { name: 'MCP Server Enablement', category: 'AI-era Engineering Enablement', description: 'AI-assisted SDLC onboarding, governance controls, safe usage patterns and developer productivity workflows.' },
  { name: 'Terraform / Bicep / ARM', category: 'Infrastructure as Code & Automation', description: 'Reusable infrastructure modules, Azure provisioning, governance checks and cloud automation.' },
  { name: 'PowerShell / Python / Azure CLI', category: 'Infrastructure as Code & Automation', description: 'Runbooks, REST API automation, reporting, self-healing operations and release task automation.' },
  { name: 'Docker / Kubernetes / AKS', category: 'Containers & Orchestration', description: 'Container release patterns, workload modernization, ACR, image promotion and scalable deployment models.' },
  { name: 'SonarQube / Checkmarx', category: 'Code Quality, Security & Compliance', description: 'Quality profiles, Quality Gates, scanner integrations, secure SDLC and vulnerability remediation.' },
  { name: 'New Relic / Azure Monitor / Splunk', category: 'Observability & Monitoring', description: 'Dashboards, telemetry, alerting, KQL, production triage and operational insight.' },
  { name: 'SCCM / SCOM / Intune', category: 'Endpoint & Infrastructure Management', description: 'Patch management, OSD, MDM, Conditional Access and hybrid SCCM-Intune administration.' },
];
