import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import profilePhoto from './data/images/Ashraaf.jpg';

const contact = {
  name: 'Ashraaf Zunaid Mohammad',
  title: 'SRE | Cloud Automation | DevOps Architect',
  focus: 'Azure Platform Engineering',
  location: 'Hyderabad, India',
  phone: '+91-8106295532',
  email: 'ashraafzunaid@gmail.com',
  github: 'https://github.com/AshraafZunaid',
  linkedin: 'https://www.linkedin.com/in/ashraaf-zunaid-52725b17b/',
};

const navItems = [
  { id: 'home', label: 'Home', type: 'section' },
  { id: 'impact', label: 'Impact', type: 'section' },
  { id: 'workflow', label: 'Workflow', type: 'section' },
  { id: 'experience', label: 'Experience', type: 'section' },
  { id: 'platforms', label: 'Platforms', type: 'section' },
  { id: 'projects', label: 'Projects', type: 'section' },
  { id: 'resume', label: 'Resume', type: 'route' },
  { id: 'contact', label: 'Contact', type: 'section' },
];

const stats = [
  { value: '10+', label: 'years across SRE, cloud automation and DevOps architecture' },
  { value: '80', label: 'Azure subscriptions governed, optimized and reported' },
  { value: '40+', label: 'applications modernized with CI/CD and release automation' },
  { value: '$50K', label: 'hard savings through Azure cleanup and governance' },
];

const impactHighlights = [
  'Standardized reusable CI/CD patterns for IIS, Azure PaaS and container workloads, reducing repeated release design effort by 45%.',
  'Designed spec-driven AI release models with branching, environments and traceability controls, improving requirement-to-production visibility by 60%.',
  'Built self-service automation with PowerShell, Azure CLI, REST APIs and runbooks, reducing manual DevOps operations by 40%.',
  'Implemented observability through New Relic, Azure Monitor, Splunk and dashboards, reducing production triage time by 35%.',
];

const deliveryWorkflow = [
  {
    stage: '01',
    title: 'Plan',
    summary: 'Convert requirements into scoped work items, ownership, branch strategy and release risk notes.',
    checks: ['Acceptance criteria', 'Environment map', 'Rollback path'],
  },
  {
    stage: '02',
    title: 'Build',
    summary: 'Standardize repository structure, reusable workflow templates, secrets, runners and build artifacts.',
    checks: ['GitHub Actions', 'Azure DevOps YAML', 'Artifact versioning'],
  },
  {
    stage: '03',
    title: 'Validate',
    summary: 'Run quality gates, dependency checks, security scans and environment-specific approvals before promotion.',
    checks: ['SonarQube', 'Checkmarx', 'Manual approvals'],
  },
  {
    stage: '04',
    title: 'Release',
    summary: 'Promote through staging and production using controlled deployments, traceability and change evidence.',
    checks: ['Deployment slots', 'Release notes', 'Audit trail'],
  },
  {
    stage: '05',
    title: 'Operate',
    summary: 'Close the loop with telemetry, alert tuning, cost governance and post-release reliability signals.',
    checks: ['New Relic', 'Azure Monitor', 'FinOps review'],
  },
];

const experiences = [
  {
    period: 'Apr 2025 - Present',
    role: 'DevOps Architect',
    company: 'SenecaGlobal',
    summary:
      'Leading CI/CD modernization, GitHub migration, MCP server enablement, Azure administration, observability and release governance for AI-assisted delivery models.',
    points: ['15+ application teams', '80% quality gate adoption', '18% avoidable Azure waste reduction'],
  },
  {
    period: 'Nov 2020 - Mar 2025',
    role: 'Lead Cloud Engineer',
    company: 'Providence',
    summary:
      'Owned Azure optimization, automation, enterprise DevOps standards, containerization, security posture and cloud governance across large-scale platform operations.',
    points: ['20% Azure cost reduction', '80 subscriptions', '20+ engineers mentored'],
  },
  {
    period: 'Jun 2020 - Nov 2020',
    role: 'Infra Technology Specialist',
    company: 'Cognizant',
    summary:
      'Built operational automation for SCCM client health, deployments, patching workflows, distribution point reliability and self-healing remediation.',
    points: ['SCCM automation', 'Self-healing diagnostics', 'Operational reliability'],
  },
  {
    period: 'Mar 2019 - May 2020',
    role: 'DevOps Engineer / Cloud Automation Engineer',
    company: 'PrimeSoft IP Solutions',
    summary:
      'Led Azure migration, ARM-based provisioning, VM catalog automation, Application Insights, Splunk integration and operational reporting.',
    points: ['500+ Azure VMs', '30% resilience gain', 'Power BI reporting'],
  },
  {
    period: 'Feb 2018 - Mar 2019',
    role: 'Senior Software Engineer - Microsoft Intune Administrator',
    company: 'Mindtree',
    summary:
      'Managed Microsoft Intune MDM, Azure AD Conditional Access, compliance policies, device configuration and hybrid SCCM-Intune administration.',
    points: ['Intune MDM', 'Conditional Access', 'Hybrid administration'],
  },
  {
    period: 'Aug 2015 - Feb 2018',
    role: 'Software Engineer - SCCM / SCOM Administrator',
    company: 'Tech Mahindra',
    summary:
      'Handled SCCM and SCOM L3 administration, patching, application deployment, monitoring, custom reporting and OSD for large enterprise estates.',
    points: ['40,000+ endpoints', '20+ distribution points', '30% patch compliance lift'],
  },
];

const capabilityGroups = [
  {
    name: 'Cloud Platform',
    items: ['Microsoft Azure', 'AKS', 'Container Apps', 'App Services', 'Functions', 'RBAC', 'Azure Policy', 'Log Analytics'],
  },
  {
    name: 'Delivery Systems',
    items: ['GitHub Actions', 'Azure DevOps', 'YAML pipelines', 'Branch strategy', 'Release governance', 'Rollback strategy'],
  },
  {
    name: 'Automation',
    items: ['Terraform', 'Bicep', 'ARM', 'Azure CLI', 'PowerShell', 'Python', 'REST APIs', 'Runbooks'],
  },
  {
    name: 'Quality & Security',
    items: ['SonarQube', 'Quality Gates', 'Checkmarx', 'Key Vault', 'Secure SDLC', 'Vulnerability remediation'],
  },
  {
    name: 'Observability',
    items: ['New Relic', 'Azure Monitor', 'Splunk', 'SCOM', 'KQL', 'Power BI', 'Dashboards', 'Alert policies'],
  },
  {
    name: 'AI-era Enablement',
    items: ['MCP servers', 'Spec-driven delivery', 'AI-assisted SDLC', 'Engineering guardrails', 'Developer productivity'],
  },
];

const projects = [
  {
    name: 'AI-assisted Release Governance',
    category: 'Platform Engineering',
    outcome: 'Created branching, promotion and governance patterns for spec-driven AI development so teams can trace requirement, implementation, validation and release.',
    stack: ['GitHub', 'Azure DevOps', 'MCP', 'YAML', 'Policy'],
  },
  {
    name: 'Azure DevOps to GitHub Migration Factory',
    category: 'CI/CD Modernization',
    outcome: 'Designed repository structure, Actions runner strategy, branch protections, secrets management and onboarding patterns for 15+ teams.',
    stack: ['GitHub Actions', 'Azure', 'Runners', 'Secrets', 'Templates'],
  },
  {
    name: 'Enterprise Azure FinOps Automation',
    category: 'Cloud Governance',
    outcome: 'Reduced avoidable cloud waste with tagging standards, cleanup workflows, finance reporting and one-click optimization automations.',
    stack: ['Azure', 'PowerShell', 'Power BI', 'Azure CLI', 'Runbooks'],
  },
  {
    name: 'Quality Gate Operating Model',
    category: 'Secure Delivery',
    outcome: 'Administered SonarQube projects, quality profiles, Checkmarx integrations and policy adoption across active repositories.',
    stack: ['SonarQube', 'Checkmarx', 'CI/CD', 'Quality Gates'],
  },
  {
    name: 'Production Observability System',
    category: 'SRE',
    outcome: 'Implemented New Relic browser monitoring, telemetry, release dashboards and alerting practices that reduced production issue triage time.',
    stack: ['New Relic', 'Azure Monitor', 'Splunk', 'KQL'],
  },
  {
    name: 'Self-healing Infrastructure Automation',
    category: 'Operations',
    outcome: 'Built SCCM, VM and application health automations that detect issues, diagnose causes and remediate failures with minimal manual intervention.',
    stack: ['SCCM', 'SCOM', 'PowerShell', 'REST APIs'],
  },
];

const certifications = [
  'Microsoft Certified Azure Fundamentals - AZ-900',
  'Microsoft Certified Azure Architect Technologies - AZ-303',
  'Microsoft Certified Azure Architect Design - AZ-304',
];

const App: React.FC = () => {
  const [activeProject, setActiveProject] = useState(projects[0].name);
  const selectedProject = useMemo(
    () => projects.find((project) => project.name === activeProject) ?? projects[0],
    [activeProject],
  );
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#06070a] text-zinc-100 selection:bg-cyan-300 selection:text-zinc-950">
      <div className="site-shell">
        <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#06070a]/88 backdrop-blur-xl">
          <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <button type="button" onClick={() => scrollToSection('home')} className="brand-button">
              <span className="brand-mark">AZ</span>
              <span className="hidden sm:inline">{contact.name}</span>
            </button>
            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                item.type === 'route' ? (
                  <Link key={item.id} to="/resume" className="nav-link">
                    {item.label}
                  </Link>
                ) : (
                  <button key={item.id} type="button" onClick={() => scrollToSection(item.id)} className="nav-link">
                    {item.label}
                  </button>
                )
              ))}
            </div>
            <a href={`mailto:${contact.email}`} className="command-button">
              Hire / Consult
            </a>
          </nav>
        </header>

        <main>
          <section id="home" className="hero-section">
            <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
              <div>
                <p className="eyebrow">Available for platform architecture, SRE and DevOps transformation</p>
                <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[0.98] text-white sm:text-6xl lg:text-7xl">
                  DevOps architecture for teams moving faster than their tooling.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
                  I design resilient Azure platforms, CI/CD operating models, observability systems and AI-era delivery guardrails that turn fragmented engineering practices into repeatable product velocity.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => scrollToSection('projects')} className="primary-button">
                    View Work
                  </button>
                  <button type="button" onClick={() => scrollToSection('experience')} className="secondary-button">
                    Career Signal
                  </button>
                  <Link to="/resume" className="secondary-button">
                    Resume
                  </Link>
                  <a href={`mailto:${contact.email}`} className="secondary-button">
                    {contact.email}
                  </a>
                </div>
                <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
                  {stats.map((stat) => (
                    <div key={stat.value} className="metric-tile">
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="operator-panel">
                <div className="profile-plate">
                  <img src={profilePhoto} alt={contact.name} />
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Platform Lead</p>
                    <h2>{contact.name}</h2>
                    <p>{contact.title}</p>
                  </div>
                </div>
                <div className="terminal-window">
                  <div className="terminal-bar">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="space-y-4 font-mono text-sm">
                    <p><span className="text-emerald-300">$</span> assess-delivery-platform</p>
                    <p className="text-zinc-300">mode: spec-driven | cloud: azure | controls: secure</p>
                    <p className="text-cyan-200">output: reusable pipelines, governed releases, visible reliability</p>
                  </div>
                </div>
                <div className="signal-grid">
                  <span>CI/CD Modernization</span>
                  <span>Azure Governance</span>
                  <span>MCP Enablement</span>
                  <span>Production SRE</span>
                </div>
              </aside>
            </div>
          </section>

          <section id="impact" className="section-band">
            <div className="section-heading">
              <p className="eyebrow">Operating impact</p>
              <h2>Built for measurable delivery outcomes.</h2>
            </div>
            <div className="impact-grid">
              {impactHighlights.map((highlight, index) => (
                <article key={highlight} className="impact-card">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{highlight}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="workflow" className="section-band alt-band">
            <div className="section-heading">
              <p className="eyebrow">Delivery workflow</p>
              <h2>A practical CI/CD operating model from plan to production.</h2>
            </div>
            <div className="workflow-rail" aria-label="CI/CD delivery workflow">
              {deliveryWorkflow.map((step) => (
                <article key={step.stage} className="workflow-card">
                  <span className="workflow-stage">{step.stage}</span>
                  <h3>{step.title}</h3>
                  <p>{step.summary}</p>
                  <div className="tag-row">
                    {step.checks.map((check) => (
                      <span key={check}>{check}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="experience" className="section-band alt-band">
            <div className="section-heading">
              <p className="eyebrow">Experience map</p>
              <h2>From endpoint operations to Azure platform strategy.</h2>
            </div>
            <div className="timeline-stack">
              {experiences.map((experience) => (
                <article key={`${experience.company}-${experience.period}`} className="timeline-row">
                  <div className="timeline-date">{experience.period}</div>
                  <div className="timeline-body">
                    <p className="company">{experience.company}</p>
                    <h3>{experience.role}</h3>
                    <p>{experience.summary}</p>
                    <div className="tag-row">
                      {experience.points.map((point) => (
                        <span key={point}>{point}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="platforms" className="section-band">
            <div className="section-heading">
              <p className="eyebrow">Platform toolkit</p>
              <h2>Architecture, automation and reliability under one roof.</h2>
            </div>
            <div className="capability-grid">
              {capabilityGroups.map((group) => (
                <article key={group.name} className="capability-card">
                  <h3>{group.name}</h3>
                  <div>
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="projects" className="section-band alt-band">
            <div className="section-heading">
              <p className="eyebrow">Selected systems</p>
              <h2>Real portfolio work, shaped from your resume.</h2>
            </div>
            <div className="project-console">
              <div className="project-list" role="tablist" aria-label="Selected project list">
                {projects.map((project) => (
                  <button
                    key={project.name}
                    type="button"
                    role="tab"
                    aria-selected={activeProject === project.name}
                    onClick={() => setActiveProject(project.name)}
                  >
                    <span>{project.category}</span>
                    {project.name}
                  </button>
                ))}
              </div>
              <article className="project-detail">
                <p className="eyebrow">{selectedProject.category}</p>
                <h3>{selectedProject.name}</h3>
                <p>{selectedProject.outcome}</p>
                <div className="tag-row">
                  {selectedProject.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            </div>
          </section>

          <section className="section-band">
            <div className="credentials-layout">
              <div>
                <p className="eyebrow">Credentials</p>
                <h2>Azure architecture, cloud delivery and automation credibility.</h2>
              </div>
              <div className="credential-list">
                {certifications.map((certification) => (
                  <div key={certification}>{certification}</div>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className="contact-section">
            <div className="contact-panel">
              <p className="eyebrow">Contact</p>
              <h2>Let’s modernize the delivery engine.</h2>
              <p>
                Based in {contact.location}. Open to DevOps architecture, Azure platform engineering, SRE transformation and AI-enabled release strategy conversations.
              </p>
              <div className="contact-actions">
                <a href={`mailto:${contact.email}`} className="primary-button">Email Me</a>
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="secondary-button">LinkedIn</a>
                <a href={contact.github} target="_blank" rel="noreferrer" className="secondary-button">GitHub</a>
              </div>
              <div className="contact-strip">
                <span>{contact.phone}</span>
                <span>{contact.email}</span>
                <span>{contact.location}</span>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;
