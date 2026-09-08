export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  technologies?: string[];
  color: 'cyan' | 'purple' | 'blue' | 'green' | 'orange' | 'pink';
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  feedback: string;
  date: string;
}

export const SERVICES: Service[] = [
  {
    id: 'web-development',
    title: 'Website Development',
    description: 'I offer website development services, creating custom, responsive sites and web applications that are fast, modern, and focused on real business results.',
    icon: 'Code2',
    features: [
      'Responsive Design',
      'SEO Optimized',
      'Fast Performance',
      'Modern UI/UX',
      'Cross-browser Compatible'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    color: 'cyan'
  },
  {
    id: 'software-development',
    title: 'Software Development & Maintenance',
    description: 'I offer end-to-end software development and maintenance, keeping your systems reliable, secure, and aligned with your business goals over time.',
    icon: 'Palette',
    features: [
      'Custom Software Solutions',
      'Bug Fixes & Updates',
      'Performance Optimization',
      'Technical Support',
      'Code Refactoring'
    ],
    technologies: ['Node.js', 'Python', 'React', 'PostgreSQL'],
    color: 'purple'
  },
  {
    id: 'database-design',
    title: 'Database Design & Optimization',
    description: 'I design and optimize databases so your applications can store, query, and protect data efficiently as they grow.',
    icon: 'Server',
    features: [
      'Schema Design',
      'Query Optimization',
      'Data Migration',
      'Backup Solutions',
      'Performance Tuning'
    ],
    technologies: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'],
    color: 'blue'
  },
  {
    id: 'mobile-development',
    title: 'Mobile App Development',
    description: 'I build mobile applications that feel fast, intuitive, and consistent across platforms, tailored to your product and users.',
    icon: 'Smartphone',
    features: [
      'iOS & Android Apps',
      'Cross-platform Solutions',
      'Push Notifications',
      'Offline Support',
      'App Store Deployment'
    ],
    technologies: ['React Native', 'Flutter', 'Firebase'],
    color: 'green'
  },
  {
    id: 'devops-cloud',
    title: 'DevOps & Cloud Services',
    description: 'I set up and manage cloud and DevOps workflows so your applications deploy safely, scale smoothly, and stay observable in production.',
    icon: 'Cloud',
    features: [
      'CI/CD Pipelines',
      'Cloud Migration',
      'Infrastructure as Code',
      'Monitoring & Logging',
      'Security Best Practices'
    ],
    technologies: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions'],
    color: 'orange'
  },
  {
    id: 'api-integration',
    title: 'System Integration & API Development',
    description: 'I design and integrate APIs that connect your systems cleanly, automate key workflows, and extend your platform with third-party services.',
    icon: 'Zap',
    features: [
      'RESTful APIs',
      'GraphQL Services',
      'Third-party Integration',
      'API Documentation',
      'Webhook Implementation'
    ],
    technologies: ['Express', 'FastAPI', 'GraphQL', 'REST'],
    color: 'pink'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'E-commerce Checkout Flow',
    rating: 5,
    feedback: 'I contributed in this project by building a smooth e-commerce checkout experience, refining the user flow, and making the purchase journey fast and reliable.',
    date: 'September 2024'
  },
  {
    id: 'testimonial-2',
    name: 'Mobile App Launch',
    rating: 5,
    feedback: 'I contributed in this project by developing the mobile app foundation, implementing core screens, and helping deliver a clean launch-ready experience.',
    date: 'August 2024'
  },
  {
    id: 'testimonial-3',
    name: 'Brand Identity Website',
    rating: 5,
    feedback: 'I contributed in this project by designing and shipping a website that reflected the brand identity clearly and improved the overall digital presence.',
    date: 'July 2024'
  },
  {
    id: 'testimonial-4',
    name: 'Cloud Migration Setup',
    rating: 5,
    feedback: 'I contributed in this project by migrating key systems to the cloud, improving deployment performance, and helping reduce operational overhead.',
    date: 'June 2024'
  },
  {
    id: 'testimonial-5',
    name: 'Inventory Management System',
    rating: 5,
    feedback: 'I contributed in this project by building an inventory management system that streamlined operations and made daily tracking more efficient.',
    date: 'May 2024'
  },
  {
    id: 'testimonial-6',
    name: 'Payment Integration Module',
    rating: 5,
    feedback: 'I contributed in this project by integrating payment APIs, stabilizing transaction flows, and making the platform easier to use end to end.',
    date: 'April 2024'
  }
];
