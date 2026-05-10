interface PersonalData {
  name: string;
  title: string;
  tagline: string;
  about: string;
  photo: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
}

// Placeholder data. Replace with your actual details.
const personalData: PersonalData = {
  name: 'Ashraaf Zunaid Mohammad',
  title: 'SRE | Cloud Automation | DevOps Architect | Azure Platform Engineering',
  tagline: 'Building resilient Azure platforms, intelligent automation, CI/CD modernization and observable cloud-native delivery.',
  about:
    'SRE, Cloud Automation, DevOps Architecture, Platform Engineering and AI-enabled release strategy leader with 10+ years of experience across Azure platforms, GitHub Actions, Azure DevOps, Kubernetes, Terraform, observability, secure delivery and developer productivity.',
  photo: '/images/ashraaf.jpg',
  location: 'Hyderabad, India',
  email: 'ashraafzunaid@gmail.com',
  github: 'https://github.com/AshraafZunaid',
  linkedin: 'https://www.linkedin.com/in/ashraaf-zunaid-52725b17b/',
};

export default personalData;
