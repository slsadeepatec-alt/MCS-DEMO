import {
  EngineeringProject,
  EngineeringService,
  RetailProductCategory,
} from '@/types';

export const MCS_ENGINEERING_PROFILE = {
  companyName: 'MCS Engineering',
  tagline: 'Building Design, Construction, All The MEP Work and Maintenance Services',
  introduction:
    'MCS Engineering is a Mechanical, Electrical, Plumbing & Civil works construction company in Sri Lanka, specialising in design, build, material supply, installation, servicing, upgrading and maintenance of MEP systems.',
  scopeSummary:
    'Our scope covers Engineering Design, Documentation, Submittals Approval, Shop Drawings, Coordination Drawings, Consultancy and Construction across Mechanical, Electrical, Civil, Solar, Fire Protection and Steel Fabrication works.',
  standardsCommitment:
    'MCS Engineering works with high efficiency in accordance with local and international standards of quality, security, and safety, deploying trained and experienced staff dedicated to contract terms and environmental preservation.',
  vision:
    'To become one of the leading and most reliable MEP & Civil contracting companies in Sri Lanka.',
  mission:
    'To deliver high-quality, cost-effective projects on schedule and enhance client satisfaction through continuous improvement in safety, quality, service delivery and environmental awareness.',
  qualityCommitment:
    'MCS Engineering is committed to meeting customer requirements through continual improvement of its Quality Management System.',
  ehsPolicy:
    'MCS Engineering affirms its commitment to conserve the environment and provide a safe and healthy workplace to all employees.',
  ehsObjectives: [
    'Incorporating Environment, Health & Safety (EHS) considerations in all business decisions.',
    'Complying with legal requirements with respect to Environment, Health & Safety.',
  ],
  organizationChart: {
    leadership: ['Chairman', 'Operations Manager'],
    teams: [
      {
        name: 'Technical Team',
        roles: ['MEP Design Engineer', 'Architecture', 'Structural Engineer'],
      },
      {
        name: 'Construction Team',
        roles: ['Site Engineer', 'Site Supervisor', 'Site Production Team'],
      },
      {
        name: 'Maintenance Team',
        roles: ['Site Engineer', 'Site Supervisor', 'Site Maintenance Team'],
      },
    ],
  },
} as const;

export const ENGINEERING_SERVICES: EngineeringService[] = [
  {
    id: 'plumbing-sanitary',
    slug: 'plumbing-sanitary-systems',
    title: 'Plumbing & Sanitary Systems',
    shortTitle: 'Plumbing & Sanitary',
    category: 'Plumbing',
    summary:
      'Complete design, installation, and maintenance of residential, commercial, and industrial plumbing, drainage, rainwater, sewage treatment, and LPG systems.',
    description:
      'MCS Engineering provides end-to-end plumbing and sanitary engineering from hydraulic design and shop drawings to installation, testing, and ongoing maintenance for houses, commercial buildings, and industrial facilities.',
    image: '/images/engineering/plumbing.jpg',
    imageAlt: 'Precision plumbing and sanitary piping installation',
    highlights: [
      'Plumbing & sanitary system design and installation',
      'Sanitary, storm, and rainwater drainage systems',
      'Sewage treatment, irrigation, and LPG systems',
      'Residential and industrial plumbing maintenance',
    ],
    scopeItems: [
      'Plumbing and sanitary systems',
      'Irrigation systems',
      'Sanitary and drainage systems',
      'Rainwater harvesting and drainage systems',
      'Sewage treatment systems',
      'LPG piping systems',
      'House and industrial plumbing maintenance',
    ],
    deliverables: [
      'Engineering design & coordination drawings',
      'Material supply & submittal approvals',
      'Pressure testing, commissioning & maintenance',
    ],
  },
  {
    id: 'hvac-systems',
    slug: 'hvac-systems',
    title: 'HVAC Systems',
    shortTitle: 'HVAC Systems',
    category: 'HVAC',
    summary:
      'GI & PI ducting, chilled water piping, package & DX units, fan coil units, mechanical ventilation, and commercial/industrial AC maintenance.',
    description:
      'We engineer comfortable, energy-efficient indoor climates for homes, commercial towers, and industrial plants through precision HVAC fabrication, chilled water piping, and scheduled preventive servicing.',
    image: '/images/engineering/hvac.jpg',
    imageAlt: 'Commercial HVAC ductwork and air-conditioning installation',
    highlights: [
      'GI and PI ducting fabrication and installation',
      'Chilled water piping networks',
      'Package units, DX units & Fan Coil Units (FCU)',
      'Residential, commercial & industrial AC maintenance',
    ],
    scopeItems: [
      'GI and PI ducting installation',
      'Chilled water piping work',
      'Package unit installation',
      'DX unit installation',
      'Fan Coil Unit (FCU) installation',
      'Mechanical ventilation systems',
      'Residential AC maintenance',
      'Commercial building AC maintenance',
      'Industrial AC system maintenance',
    ],
    deliverables: [
      'Heat load & airflow coordination drawings',
      'Ductwork insulation & air balancing',
      'Preventive maintenance contracts',
    ],
  },
  {
    id: 'electrical-systems',
    slug: 'electrical-systems',
    title: 'Electrical Systems',
    shortTitle: 'Electrical Systems',
    category: 'Electrical',
    summary:
      'Residential, commercial, and industrial power distribution, low-voltage systems, CCTV, PA, telephone/data networks, and electrical maintenance.',
    description:
      'MCS Engineering executes safe, standards-compliant electrical installations covering main distribution boards, low-voltage infrastructure, building security, communications, and ongoing electrical servicing.',
    image: '/images/engineering/electrical.jpg',
    imageAlt: 'Industrial electrical switchgear and distribution panel wiring',
    highlights: [
      'Residential & commercial building wiring',
      'Industrial power distribution & switchgear',
      'Low-voltage, CCTV, PA & telephone/data systems',
      'Fire detection integration & building maintenance',
    ],
    scopeItems: [
      'Residential electrical wiring',
      'Commercial building electrical wiring',
      'Industrial power distribution systems',
      'Low-voltage (LV) systems',
      'Fire detection and alarm systems',
      'CCTV security camera systems',
      'Public Address (PA) systems',
      'Telephone and structured data systems',
      'Residential and commercial electrical maintenance',
    ],
    deliverables: [
      'Single-line diagrams & shop drawings',
      'Distribution board assembly & testing',
      'Routine inspection & fault diagnostics',
    ],
  },
  {
    id: 'solar-systems',
    slug: 'solar-systems',
    title: 'Solar Systems',
    shortTitle: 'Solar Energy',
    category: 'Solar',
    summary:
      'Turnkey photovoltaic solar systems across project development, construction, financing coordination, and operations & maintenance.',
    description:
      'MCS Engineering is a family-owned engineering business specialising in turnkey construction of photovoltaic solar plants at residential, commercial, and large-scale levels—covering technical and economical optimisation across the solar value chain.',
    image: '/images/engineering/solar.jpg',
    imageAlt: 'Commercial photovoltaic solar panel array installation',
    highlights: [
      'Commercial & residential solar panel installation',
      'Large-scale photovoltaic solar plant development',
      'Technical & economic system optimisation',
      'Solar system operations & preventive maintenance',
    ],
    scopeItems: [
      'Solar panel installation',
      'Solar system maintenance',
      'Commercial photovoltaic systems',
      'Large-scale solar plant projects',
      'Solar project development & engineering',
      'Solar construction & commissioning',
      'Solar operations and maintenance (O&M)',
    ],
    deliverables: [
      'Site feasibility & system sizing documentation',
      'Turnkey PV array & inverter installation',
      'Ongoing O&M monitoring & servicing',
    ],
  },
  {
    id: 'fire-protection',
    slug: 'fire-protection-systems',
    title: 'Fire Protection Systems',
    shortTitle: 'Fire Protection',
    category: 'Fire Protection',
    summary:
      'Firefighting sprinklers, fire alarms, system modifications, emergency & exit lighting, and fire supervision systems.',
    description:
      'Protecting occupants and property with dependable life-safety engineering, including wet sprinkler networks, intelligent fire alarm panels, emergency egress illumination, and compliant system modifications.',
    image: '/images/engineering/fire-protection.jpg',
    imageAlt: 'Building fire sprinkler protection piping and safety system',
    highlights: [
      'Firefighting sprinkler installation & modification',
      'Fire alarm installation & system modification',
      'Emergency and exit lighting systems',
      'Fire supervision & monitoring systems',
    ],
    scopeItems: [
      'Firefighting sprinkler installation',
      'Fire system modifications and upgrades',
      'Fire alarm installation',
      'Fire alarm system modifications',
      'Emergency lighting systems',
      'Exit lighting systems',
      'Fire supervision systems',
    ],
    deliverables: [
      'Fire safety layout & submittal approvals',
      'Hydrostatic testing & alarm commissioning',
      'System modification & inspection support',
    ],
  },
  {
    id: 'civil-engineering',
    slug: 'civil-engineering-construction',
    title: 'Civil Engineering & Construction',
    shortTitle: 'Civil Construction',
    category: 'Civil Construction',
    summary:
      'Architectural house & commercial building design, turnkey construction, BOQ estimation, council approval documentation, and bank loan documentation.',
    description:
      'From initial architectural concepts and Bills of Quantities to council approvals, bank loan documentation, and full structural construction, MCS Engineering delivers residential and commercial buildings built to endure.',
    image: '/images/engineering/civil-construction.jpg',
    imageAlt: 'Modern commercial and residential building architecture construction',
    highlights: [
      'House & commercial building architectural design',
      'Turnkey residential & commercial construction',
      'BOQ estimation & cost consultancy',
      'Council approval & bank loan documentation',
    ],
    scopeItems: [
      'House architectural & structural design',
      'Commercial building design',
      'Residential construction',
      'Commercial building construction',
      'Bill of Quantities (BOQ) estimation',
      'Documentation preparation for council approval',
      'Documentation support for bank loan facilities',
    ],
    deliverables: [
      'Architectural, structural & MEP coordination plans',
      'Detailed BOQ & project schedule',
      'Council & bank facility approval packs',
    ],
  },
  {
    id: 'steel-fabrication',
    slug: 'steel-fabrication',
    title: 'Steel Fabrication',
    shortTitle: 'Steel Fabrication',
    category: 'Steel Fabrication',
    summary:
      'Structural steel buildings, roof trusses, precision steel installations, architectural handrails, and custom gates.',
    description:
      'Our fabrication team manufactures and erects durable structural steel frames, long-span steel roofs, staircases, handrails, and security gates engineered for clean finishes and structural strength.',
    image: '/images/engineering/steel-fabrication.jpg',
    imageAlt: 'Structural steel roof and building fabrication',
    highlights: [
      'Steel building fabrication & erection',
      'Steel roof truss fabrication & installation',
      'Custom handrail fabrication & fitting',
      'Residential & commercial gate fabrication',
    ],
    scopeItems: [
      'Steel building fabrication',
      'Steel roof fabrication',
      'Steel structure installation',
      'Handrail fabrication',
      'Gate fabrication',
      'Handrail and gate installation',
    ],
    deliverables: [
      'Workshop fabrication drawings',
      'Anti-corrosion primer & finish coating',
      'On-site structural erection & alignment',
    ],
  },
  {
    id: 'retail-items',
    slug: 'retail-items',
    title: 'Retail Items & Building Supplies',
    shortTitle: 'Retail Items',
    category: 'Retail Items',
    summary:
      'Electrical protection gear, distribution boards, cables, lighting, electrical accessories, skim coat, waterproofing, and tile-related supplies.',
    description:
      'MCS Engineering supplies essential electrical components and construction finishing materials. Product categories are kept editable via the administration dashboard; items with uncertain source wording from the original company profile are flagged for confirmation.',
    image: '/images/engineering/retail-items.jpg',
    imageAlt: 'Electrical circuit breakers, distribution gear, and installation materials',
    highlights: [
      'Lights, MCB, MCCB, RCB & Distribution Boards',
      'Electrical cables & switching accessories',
      'Skim coat & waterproofing chemicals',
      'External wall waterproofing & tile-related products',
    ],
    scopeItems: [
      'Lights and luminaires',
      'MCB, MCCB, RCB & Distribution Boards',
      'Electrical cables',
      'Electrical accessories (switches, sockets, enclosures)',
      'Skim coat',
      'External wall waterproofing products',
      'Waterproofing chemicals',
      'Tile-related products',
    ],
    isRetail: true,
  },
];

export const RETAIL_PRODUCT_CATEGORIES: RetailProductCategory[] = [
  {
    id: 'lights',
    name: 'Lights & Luminaires',
    pdfOriginalLabel: 'Lights',
    description: 'Indoor, outdoor, commercial, and energy-saving lighting fixtures.',
    needsConfirmation: false,
  },
  {
    id: 'breakers-db',
    name: 'MCB, MCCB, RCB & Distribution Boards',
    pdfOriginalLabel: 'MCB, MCCB, RCB & Distribution board',
    description: 'Circuit protection switchgear and modular distribution enclosures.',
    needsConfirmation: false,
  },
  {
    id: 'cables',
    name: 'Electrical Cables',
    pdfOriginalLabel: 'Electrical cable',
    description: 'Building wiring, armoured power cables, and low-voltage cabling.',
    needsConfirmation: false,
  },
  {
    id: 'accessories',
    name: 'Electrical Accessories',
    pdfOriginalLabel: 'Electrical accessories',
    description: 'Modular switches, socket outlets, conduits, and wiring hardware.',
    needsConfirmation: false,
  },
  {
    id: 'skim-coat',
    name: 'Skim Coat',
    pdfOriginalLabel: 'Skim Coat',
    description: 'Interior and exterior wall smoothing and finishing compound.',
    needsConfirmation: false,
  },
  {
    id: 'external-waterproofing',
    name: 'External Wall Waterproofing Products',
    pdfOriginalLabel: 'External wall water proofing pillar',
    description:
      'Protective exterior wall waterproofing coatings and barrier treatments.',
    needsConfirmation: true,
    confirmationNote:
      'Source PDF reads "External wall water proofing pillar" — confirm exact product wording/brands with MCS Engineering.',
  },
  {
    id: 'waterproofing-chemicals',
    name: 'Waterproofing Chemicals',
    pdfOriginalLabel: 'Water proofing chemical',
    description: 'Liquid membranes, crystalline admixtures, and slab sealing compounds.',
    needsConfirmation: false,
  },
  {
    id: 'tile-products',
    name: 'Tile-Related Products / Mortar',
    pdfOriginalLabel: 'Tile Motor',
    description: 'Tile adhesives, grouts, and surface preparation materials.',
    needsConfirmation: true,
    confirmationNote:
      'Source PDF reads "Tile Motor" (likely "Tile Mortar" or tile cutter/motor) — flagged for company confirmation.',
  },
];

/**
 * Intentionally empty by default: no fictional completed projects may be displayed.
 * Real projects will be populated from the database / admin dashboard in Phase 4.
 */
export const INITIAL_ENGINEERING_PROJECTS: EngineeringProject[] = [];

export function getEngineeringServiceBySlug(
  slug: string
): EngineeringService | undefined {
  return ENGINEERING_SERVICES.find((service) => service.slug === slug);
}
