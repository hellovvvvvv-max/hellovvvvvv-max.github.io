export interface HospitalItem {
  id: string;
  name: string;
  city: string;
  tier: string;
  accreditation: string[];
  beds: string;
  departments: string;
  image: string;
  featured?: boolean;
  summary: string;
  internationalSupport: string;
}

export const HOSPITALS: HospitalItem[] = [
  {
    id: 'fosun-chancheng',
    name: 'Foshan Fosun Chancheng Hospital',
    city: 'Foshan / Guangzhou Metro',
    tier: 'Class A Tertiary Private-Public Benchmark',
    accreditation: ['Class A Tertiary (3A)', 'JCI-Aligned VIP Standards', 'VIP Fast-Track Channel'],
    beds: '1,200+ Beds',
    departments: '45+ Clinical Units',
    image: '/images/wellness/hospital-vip.webp',
    featured: true,
    summary:
      'Flagship medical hub of our 6-Day Greater Bay Area Wellness Journey. Offers dedicated VIP green-channel precision screening with zero public-queue delays and 1-on-1 bilingual physician consultations.',
    internationalSupport: 'Bilingual medical reports, dedicated international VIP lounge, direct Western + TCM integrative review.',
  },
  {
    id: 'gba-smile-atelier',
    name: 'GBA Digital Esthetic Dental Partner Center',
    city: 'Guangzhou (Zhujiang New Town / Tianhe)',
    tier: 'Licensed Esthetic Dental Center',
    accreditation: ['ISO Sterilization Protocols', '3D Intraoral Scanning', 'Master Ceramist Lab'],
    beds: '18 Private Suites',
    departments: 'Veneers · Implants · Orthodontics',
    image: '/images/veneers/hero-smile.webp',
    featured: true,
    summary:
      'Specialized esthetic dentistry partner focusing on 0.2mm ultra-thin porcelain veneers, facial-harmony digital mock-ups, and multi-day turnaround tailored for fly-in overseas patients.',
    internationalSupport: 'Remote photo smile assessment, English/Mandarin/Cantonese care team, trial-fit approval before final bonding.',
  },
  {
    id: 'guangzhou-intl-tertiary',
    name: 'Guangzhou Class A Tertiary International Wing',
    city: 'Guangzhou',
    tier: 'Class A Tertiary (3A)',
    accreditation: ['National Key Clinical Specialties', 'International Medical Dept.'],
    beds: '2,000+ Beds',
    departments: '55+ Specialties',
    image: '/images/wellness/hero-guangzhou.webp',
    summary:
      'Coordinated access to leading Guangzhou tertiary specialist departments for complex second opinions, advanced imaging (3.0T MRI / PET-CT), ophthalmology, and cardiovascular diagnostics.',
    internationalSupport: 'Priority international appointment scheduling, medical escort interpretation, translated discharge summaries.',
  },
  {
    id: 'shanghai-beijing-network',
    name: 'Beijing & Shanghai Tertiary Referral Network',
    city: 'Beijing & Shanghai',
    tier: 'Class A Tertiary & JCI Partner Network',
    accreditation: ['Class A Tertiary (3A)', 'Selected JCI Hospitals'],
    beds: '1,500+ Avg. Beds',
    departments: 'Oncology · Cardiology · Neurology',
    image: '/images/wellness/hotel-baietan.webp',
    summary:
      'Extended coordination across China’s top national centers when a patient’s medical records indicate highly specialized tertiary consultation beyond the Greater Bay Area.',
    internationalSupport: 'Pre-travel medical record translation, specialist matching within 48 hours, airport-to-clinic concierge.',
  },
];
