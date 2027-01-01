export interface DgCoreService {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
  icon: 'design' | 'installation' | 'commissioning' | 'maintenance';
}

export const DG_ENGINEERING_PROFILE = {
  brandName: 'D&G ENGINEERING',
  displayName: 'D&G Engineering',
  parentLabel: 'A MEMBER OF MCS GROUP',
  specialtyLine: 'HVAC DESIGN | INSTALLATION | TESTING & COMMISSIONING',
  tagline: 'ENGINEERING COMFORT. DELIVERING QUALITY.',
  overview: {
    heading: 'Company Overview',
    paragraphs: [
      'D&G Engineering is a specialised HVAC engineering company operating under MCS Group, providing professional Heating, Ventilation and Air Conditioning (HVAC) solutions for residential, commercial and industrial buildings.',
      'We deliver comprehensive HVAC engineering services, covering system design, supply, installation, testing, commissioning and maintenance. Our focus is on providing reliable, energy-efficient and cost-effective air conditioning and ventilation solutions that meet project specifications, industry standards and client expectations.',
    ],
  },
  coreServices: [
    {
      id: 'hvac-system-design',
      title: 'HVAC System Design',
      shortTitle: 'System Design',
      description:
        'Precision engineering planning, cooling load calculations, equipment sizing, and technical drawings tailored to project requirements.',
      items: [
        'HVAC system planning and design.',
        'Cooling load calculations.',
        'Equipment selection and sizing.',
        'Ducting and ventilation design.',
        'Technical drawings and specifications.',
      ],
      image: '/images/engineering/hvac.jpg',
      imageAlt: 'Commercial HVAC system planning and ducting design',
      icon: 'design',
    },
    {
      id: 'hvac-installation',
      title: 'HVAC Installation',
      shortTitle: 'Installation',
      description:
        'Quality-focused supply and installation covering split, inverter, VRF/VRV, chilled water, refrigerant piping, ducting, and exhaust systems.',
      items: [
        'Split and inverter AC systems.',
        'VRF and VRV air conditioning systems.',
        'Chilled water air conditioning systems.',
        'Refrigerant piping and insulation.',
        'Ducting and ventilation installation.',
        'Exhaust and fresh air systems.',
      ],
      image: '/images/divisions/engineering-division.jpg',
      imageAlt: 'Commercial HVAC installation for modern buildings',
      icon: 'installation',
    },
    {
      id: 'testing-commissioning',
      title: 'Testing & Commissioning',
      shortTitle: 'Testing & Commissioning',
      description:
        'Systematic performance verification, pressure testing, air balancing, and complete technical handover documentation.',
      items: [
        'Equipment performance testing.',
        'Refrigerant pressure and leakage testing.',
        'Air balancing and airflow measurements.',
        'System commissioning.',
        'Inspection and technical reporting.',
        'Client handover and documentation.',
      ],
      image: '/images/engineering/electrical.jpg',
      imageAlt: 'HVAC testing, airflow commissioning, and technical inspection',
      icon: 'commissioning',
    },
    {
      id: 'maintenance-technical-support',
      title: 'Maintenance & Technical Support',
      shortTitle: 'Maintenance & AMC',
      description:
        'Preventive and corrective servicing, troubleshooting, equipment upgrades, and dependable Annual Maintenance Contracts (AMC).',
      items: [
        'Preventive maintenance.',
        'Corrective and breakdown repairs.',
        'HVAC system troubleshooting.',
        'Equipment replacement and upgrades.',
        'Annual maintenance contracts (AMC).',
      ],
      image: '/images/engineering/plumbing.jpg',
      imageAlt: 'HVAC piping and preventive maintenance technical support',
      icon: 'maintenance',
    },
  ] as DgCoreService[],
  targetProjects: [
    'Residential apartments and housing developments.',
    'Hotels and hospitality buildings.',
    'Commercial buildings and office complexes.',
    'Shopping malls and retail developments.',
    'Industrial buildings and factories.',
    'Hospitals and institutional buildings.',
  ],
  mission:
    'To provide high-quality, reliable and energy-efficient HVAC engineering solutions through professional engineering practices, skilled technical teams and customer-focused service.',
  vision:
    'To become a trusted HVAC engineering solutions provider in Sri Lanka and international markets, recognised for engineering excellence, innovation and customer satisfaction.',
  whyChoose: [
    'Professional HVAC engineering solutions.',
    'Design-to-commissioning service capability.',
    'Skilled and experienced technical workforce.',
    'Quality-focused installation practices.',
    'Cost-effective engineering solutions.',
    'Reliable after-sales service and maintenance.',
    'Commitment to safety and project deadlines.',
  ],
  parentCompanyDivisions: [
    {
      name: 'MCS Engineering',
      description: 'MEP engineering, building services, construction and maintenance.',
      href: '/engineering',
    },
    {
      name: 'D&G Engineering',
      description: 'HVAC design, installation, testing and commissioning.',
      href: '/dg-engineering',
    },
    {
      name: 'MCS Ceylon Travels',
      description: 'Tourism and senior citizen travel services.',
      href: '/travels',
    },
    {
      name: 'MCS VitaNature',
      description: 'Natural food production and dry fruit products.',
      href: '/vitanature',
    },
    {
      name: 'Artha Academy',
      description: 'Mathematics classes (Grades 6–11) and AC/Electrical technical certificate courses.',
      href: '/artha-academy',
    },
  ],
  contact: {
    name: 'D&G ENGINEERING',
    parentLabel: 'A Member of MCS Group',
    address: '108/B, Colombo Road, Polgahawela, Sri Lanka.',
    whatsappNumber: '+94762754503',
    whatsappDisplay: '076 275 4503',
    email: 'mcs.imv.engineering@gmail.com',
  },
  heroImage: '/images/engineering/hvac.jpg',
  heroImageAlt: 'Commercial HVAC ductwork and air conditioning engineering by D&G Engineering',
} as const;
