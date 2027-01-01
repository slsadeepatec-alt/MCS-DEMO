export interface CoreValue {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'award'
    | 'shield'
    | 'heart'
    | 'check'
    | 'sparkles'
    | 'users';
}

export const MCS_GROUP_CONTENT = {
  hero: {
    eyebrow: 'Diversified Sri Lankan Enterprise',
    headline: 'BUILDING THE FUTURE. DISCOVERING THE WORLD.',
    description:
      'MCS Group delivers professional engineering and construction solutions, memorable Sri Lankan travel experiences, and natural food innovation.',
    image: '/images/hero/mcs-group-hero.jpg',
    imageAlt:
      'Modern glass-and-concrete commercial architecture with MEP rooftop infrastructure overlooking lush Sri Lankan hills',
  },
  welcome: {
    heading: 'Welcome to MCS Group',
    description:
      'MCS Group is a diversified business organisation in Sri Lanka, operating across engineering and construction services, tourism and travel experiences, and proposed natural food and wellness manufacturing.',
    secondaryParagraph:
      'Built on trust, technical discipline, and warm Sri Lankan hospitality, MCS Group connects infrastructure excellence with meaningful journeys and agricultural value addition—serving engineering clients, senior travellers and international visitors, alongside domestic and global food markets.',
  },
  vision:
    'To develop a diversified Sri Lankan business organisation recognised for professional services, quality solutions, safety, natural product innovation, and lasting customer satisfaction across industries.',
  mission:
    'To deliver reliable, cost-effective engineering and construction solutions through MCS Engineering, create safe and memorable journeys through MCS Ceylon Travels, and develop quality natural food products through MCS VitaNature.',
  divisions: [
    {
      id: 'engineering',
      name: 'MCS Engineering',
      subtitle: 'Engineering & Building Services',
      description:
        'Professional MEP, building design, construction, civil engineering, solar energy and maintenance solutions.',
      href: '/engineering',
      ctaLabel: 'Explore Engineering',
      image: '/images/divisions/engineering-division.jpg',
      imageAlt: 'Modern commercial building architecture representing MCS Engineering',
      accentColor: '#274A9B',
      statusLabel: 'Active Division',
    },
    {
      id: 'travels',
      name: 'MCS Ceylon Travels',
      subtitle: 'Tourism & Travel Services',
      description:
        'Discover the beauty of Sri Lanka through cultural experiences, relaxing holidays, wildlife adventures and senior citizen-friendly travel.',
      href: '/travels',
      ctaLabel: 'Explore Travel',
      image: '/images/travels/sigiriya.jpg',
      imageAlt: 'Sigiriya Lion Rock Fortress in Sri Lanka representing MCS Ceylon Travels',
      accentColor: '#0D9488',
      statusLabel: 'Active Division',
    },
    {
      id: 'vitanature',
      name: 'MCS VitaNature',
      subtitle: 'Natural Foods, Nutrition & Wellness Products',
      description:
        "Discover natural food products, dehydrated tropical fruits, nutritious fruit powders, green nutrition powders and plant-based wellness products inspired by Sri Lanka's agricultural resources.",
      href: '/vitanature',
      ctaLabel: 'Explore VitaNature',
      image: '/images/vitanature/hero.jpg',
      imageAlt: 'Sri Lankan tropical fruits and green leaves representing MCS VitaNature',
      accentColor: '#2E7D32',
      statusLabel: 'Proposed / Under Development',
    },
  ],
  whyChoose: [
    {
      id: 'quality',
      title: 'Quality Solutions',
      description:
        'Disciplined engineering standards and thoughtfully arranged travel itineraries focused on dependable outcomes.',
      iconName: 'award',
    },
    {
      id: 'professional',
      title: 'Professional Service',
      description:
        'Structured planning, technical documentation, and attentive coordination from initial enquiry to completion.',
      iconName: 'check',
    },
    {
      id: 'satisfaction',
      title: 'Customer Satisfaction',
      description:
        'Every project and every journey is tailored around client requirements, schedule reliability, and transparent care.',
      iconName: 'heart',
    },
    {
      id: 'safety',
      title: 'Safety and Reliability',
      description:
        'Strong emphasis on Environment, Health & Safety practices in engineering and calm, dependable travel logistics.',
      iconName: 'shield',
    },
    {
      id: 'excellence',
      title: 'Commitment to Excellence',
      description:
        'Continuous improvement across MEP delivery, civil execution, and Sri Lankan hospitality.',
      iconName: 'sparkles',
    },
    {
      id: 'customer-focused',
      title: 'Customer-Focused Approach',
      description:
        'Dedicated communication channels for engineering quotes, private family tours, and senior citizen travel coordination.',
      iconName: 'users',
    },
  ] as CoreValue[],
  futureGoals: [
    'Expand turnkey MEP, civil construction, and photovoltaic solar project capabilities across Sri Lanka.',
    'Establish MCS Ceylon Travels as a trusted Sri Lankan tourism brand known for senior citizen-friendly travel.',
    'Develop strategic partnerships with hospitality providers, transport partners, and engineering suppliers.',
    'Enhance digital enquiry, quotation, and project/itinerary management capabilities for local and international clients.',
    'Explore thoughtful future business expansion opportunities under the MCS Group umbrella.',
  ],
  groupStructure: {
    parent: {
      name: 'MCS GROUP',
      subtitle: 'Group of Companies — Sri Lanka',
    },
    children: [
      {
        name: 'MCS Engineering',
        role: 'Engineering & Building Services',
        details: [
          'MEP Design, Supply & Installation',
          'Civil Engineering & Building Construction',
          'Solar Energy & Fire Protection',
          'Steel Fabrication & Maintenance Services',
        ],
      },
      {
        name: 'MCS Ceylon Travels',
        role: 'Tourism & Travel Services',
        details: [
          'Senior Citizen Tourism (Signature Focus)',
          'Domestic & Inbound International Tours',
          'Buddhist Pilgrimage & Cultural Heritage',
          'Wildlife, Hill Country, Beach & Village Tours',
        ],
      },
      {
        name: 'MCS VitaNature',
        role: 'Natural Foods, Nutrition & Wellness (Proposed)',
        details: [
          'Dehydrated & Dried Tropical Fruits',
          'Natural Fruit Powders',
          'Dried Leafy Vegetables & Green Nutrition',
          'Herbal Wellness & Export Market Development',
        ],
      },
      {
        name: 'D&G Engineering',
        role: 'HVAC Design, Installation, Testing & Commissioning',
        details: [
          'HVAC System Planning, Cooling Loads & Design',
          'Split, Inverter, VRF/VRV & Chilled Water Systems',
          'Testing, Air Balancing & System Commissioning',
          'Preventive Maintenance & Annual Contracts (AMC)',
        ],
      },
      {
        name: 'Artha Academy',
        role: 'Education & Technical Training Initiative',
        details: [
          'Mathematics Classes (Grades 6 to 11)',
          'Air Conditioning (AC) Technician Certificate Course',
          'Electrical Technician Certificate Course',
          'Practical Skill & Career Development',
        ],
      },
    ],
  },
} as const;
