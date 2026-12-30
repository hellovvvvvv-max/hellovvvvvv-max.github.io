export interface HospitalItem {
  id: string;
  name: string;
  city: string;
  tier: string;
  accreditation: string[];
  beds: string;
  departments: string;
  highlightMetric: string;
  image: string;
  featured?: boolean;
  summary: string;
  internationalSupport: string;
}

export const HOSPITALS: HospitalItem[] = [
  {
    id: 'fosun-chancheng',
    name: 'Foshan Fosun Chancheng Hospital',
    city: 'Foshan · Guangzhou Metro (GBA)',
    tier: 'Class A Tertiary Flagship Partner',
    accreditation: ['Class A Tertiary (3A)', 'VIP Green Channel', 'Integrative Western + TCM'],
    beds: '1,200+ Beds',
    departments: '45+ Clinical Units',
    highlightMetric: 'Flagship Hub of Our 6-Day Guangzhou Wellness Journey',
    image: '/images/wellness/hospital-vip.webp',
    featured: true,
    summary:
      'Premier Greater Bay Area diagnostic partner delivering single-morning VIP precision screening with zero public-queue delays, official bilingual reports, and 1-on-1 joint Western–TCM interpretation.',
    internationalSupport: 'Dedicated VIP international lounge, bilingual medical escorts, direct coordination with our Five-Star Pearl River itinerary.',
  },
  {
    id: 'gba-smile-atelier',
    name: 'GBA Digital Esthetic Dental Partner Center',
    city: 'Guangzhou (Greater Bay Area)',
    tier: 'Licensed Esthetic Dentistry Center',
    accreditation: ['ISO Sterilization', '3D Intraoral Scanning', 'Master Ceramic Lab'],
    beds: '18 Private Suites',
    departments: '0.2mm Veneers · Implants · Digital Smile',
    highlightMetric: '16-Piece 0.2mm Veneers From ~$1,520 USD · Live Trial Fit',
    image: '/images/veneers/hero-smile.webp',
    featured: true,
    summary:
      'Specialized esthetic dentistry studio crafting ultra-thin 0.2mm enamel-preserving porcelain veneers across 4 transparent tiers, built for smooth 4–6 day international visits.',
    internationalSupport: 'Free remote smile photo pre-assessment, English/Mandarin/Cantonese care team, live mirror trial fit before final bonding.',
  },
  {
    id: 'pumch-beijing',
    name: 'Peking Union Medical College Hospital (PUMCH)',
    city: 'Beijing',
    tier: 'Class A Tertiary · Ranked #1 in China',
    accreditation: ['Founded 1921 (Rockefeller)', 'China #1 Comprehensive', 'International Medical Dept.'],
    beds: '1,800 Beds',
    departments: '52 Clinical Depts',
    highlightMetric: 'China’s Benchmark National Referral Center',
    image: '/images/wellness/arrival-guangzhou.webp',
    summary:
      'Widely recognized as China’s top comprehensive medical institution for complex diagnostics, rare diseases, and executive international health checkups.',
    internationalSupport: 'Dedicated International Medical Services wing coordinated with bilingual escorts and pre-translated medical histories.',
  },
  {
    id: 'fuwai-beijing',
    name: 'Fuwai Hospital, CAMS',
    city: 'Beijing',
    tier: 'National Center for Cardiovascular Diseases',
    accreditation: ['World’s Largest Cardiac Center', 'Class A Tertiary (3A)', '15,000 Surgeries/Yr'],
    beds: '1,200 Beds',
    departments: '22 Cardiac Depts',
    highlightMetric: '~15,000 Cardiac Surgeries & 50,000 Interventions/Yr',
    image: '/images/wellness/hotel-baietan.webp',
    summary:
      'The world’s highest-volume cardiovascular hospital, offering unparalleled surgical depth, structural heart care, and preventive cardiac diagnostics.',
    internationalSupport: 'Pre-travel cardiac imaging translation, bilingual specialist coordination, and structured post-visit reporting.',
  },
  {
    id: 'tiantan-beijing',
    name: 'Beijing Tiantan Hospital',
    city: 'Beijing',
    tier: 'National Neurological & Neurosurgery Leader',
    accreditation: ['Nature Index Global #120', 'Neurosurgery & BCI Pioneer', 'Class A Tertiary (3A)'],
    beds: '1,650 Beds',
    departments: '67 Clinical Depts',
    highlightMetric: 'Leading Global Neurosurgery, Gamma Knife & BCI Research',
    image: '/images/wellness/lingnan-garden.webp',
    summary:
      'China’s flagship center for neurosurgery, cerebrovascular intervention, Gamma Knife radiosurgery, and next-generation neurological diagnostics.',
    internationalSupport: 'MRI/DICOM pre-assessment routing, bilingual interpretation, and multidisciplinary international discharge summaries.',
  },
  {
    id: 'xiangshan-zhuhai',
    name: 'Xiangshan International Medical Center (Zhuhai People’s Hospital)',
    city: 'Zhuhai · Greater Bay Area',
    tier: 'GBA International Specialist Hub',
    accreditation: ['HK / Macau Academic Specialists', 'Class A Tertiary (3A)', 'Cross-Border GBA Care'],
    beds: 'International VIP Wing',
    departments: 'Oncology · Cardiology · Stroke · Surgery',
    highlightMetric: 'Direct Access to Hong Kong, Macau & Mainland Fellows',
    image: '/images/wellness/tcm-consult.webp',
    summary:
      'Flagship Greater Bay Area international medical center uniting Hong Kong, Macau, and Mainland fellows across cardiology, oncology, cerebrovascular care, and surgery.',
    internationalSupport: 'Seamless cross-border access from Hong Kong, Macau & Guangzhou with dedicated English-speaking coordinators.',
  },
];
