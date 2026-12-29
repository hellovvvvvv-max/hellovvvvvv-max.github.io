export interface TourCard {
  id: string;
  category: 'checkup' | 'dental' | 'tcm-sleep';
  title: string;
  subtitle: string;
  city: string;
  duration: string;
  audience: string;
  priceLabel: string;
  image: string;
  href: string;
  featured?: boolean;
  highlights: string[];
}

export const TOURS: TourCard[] = [
  // Health Checkup Tours (#1 Featured = User's Guangzhou PPT)
  {
    id: 'guangzhou-wellness-6d',
    category: 'checkup',
    title: 'Guangzhou · Foshan · Shunde Executive Checkup & TCM Wellness',
    subtitle: 'VIP Western precision screening + TCM master therapy + Lingnan heritage',
    city: 'Guangzhou · Foshan · Shunde',
    duration: '6 Days / 5 Nights',
    audience: 'Executives · Couples · Families · 240h / 30d Visa-Free',
    priceLabel: 'Private Custom Quote · 5N Sheraton Bai’E Tan',
    image: '/images/wellness/arrival-guangzhou.webp',
    href: '/tours/guangzhou-wellness-6d',
    featured: true,
    highlights: [
      'Foshan Fosun Chancheng Hospital VIP green-channel screening',
      'Senior TCM pulse consultation, dragon-fire moxibustion & medicinal banquet',
      'Chen Clan Hall, Yongqing Fang, Ancestral Temple Lion Dance & Qinghui Garden',
    ],
  },
  {
    id: 'gba-express-checkup-3d',
    category: 'checkup',
    title: 'Greater Bay Area Weekend Precision Checkup Express',
    subtitle: 'Fast-track full-body screening designed for Singapore & Malaysia flyers',
    city: 'Guangzhou / Foshan',
    duration: '3 Days / 2 Nights',
    audience: 'Busy Professionals (SG / MY / HK)',
    priceLabel: 'Custom Itemized Quote',
    image: '/images/wellness/hospital-vip.webp',
    href: '/tours/guangzhou-wellness-6d#inquiry',
    highlights: [
      'Friday evening arrival, Saturday morning VIP screening',
      'Bilingual physician debrief & digital report delivery',
      'Private airport transfers & 1-on-1 medical interpreter',
    ],
  },
  {
    id: 'gba-coastal-vitality-6d',
    category: 'checkup',
    title: 'Greater Bay Area Coastal Vitality & Checkup Retreat',
    subtitle: 'Medical checkup paired with Hong Kong-Zhuhai-Macao Bridge coastal leisure',
    city: 'Guangzhou · Foshan · Zhuhai',
    duration: '6 Days / 5 Nights',
    audience: 'Active Travelers & Wellness Couples',
    priceLabel: 'Private Custom Quote',
    image: '/images/wellness/lingnan-garden.webp',
    href: '/tours/guangzhou-wellness-6d',
    highlights: [
      'Days 1–4 focused on Western screening & TCM restoration',
      'Zhuhai Lover’s Road coastal walk & mega-bridge sightseeing',
      'Private chauffeur & four-diamond/five-star hotel options',
    ],
  },

  // Dental & Veneer Tours (#1 Featured = User's 0.2mm Veneers HTML)
  {
    id: 'porcelain-veneers-02mm',
    category: 'dental',
    title: '0.2mm Ultra-Thin Porcelain Veneers · Bespoke Smile Design',
    subtitle: 'Enamel-preserving porcelain artistry in 4 transparent ceramic tiers',
    city: 'Guangzhou',
    duration: '4–6 Days (Single Trip)',
    audience: 'Singapore · Malaysia · Australia · Global Clients',
    priceLabel: 'From ~$1,520 USD / 16 pcs',
    image: '/images/veneers/hero-smile.webp',
    href: '/treatments/porcelain-veneers',
    featured: true,
    highlights: [
      '0.2mm ultra-thin porcelain — minimal to no prep based on clinical exam',
      'Remote smile photo assessment before booking flights',
      'Trial-fit preview before final bonding · Save 65%–75% vs SG/AU/US',
    ],
  },
  {
    id: 'dental-implant-gba',
    category: 'dental',
    title: 'Precision Dental Implants & Crown Restoration Trip',
    subtitle: '3D CBCT-guided Swiss/European implant systems with bilingual care',
    city: 'Guangzhou / Shenzhen',
    duration: 'Two Short Visits (3–5 Days Each)',
    audience: 'International Restorative Dental Patients',
    priceLabel: 'Itemized Plan in 48h',
    image: '/images/veneers/tech-02mm-porcelain.webp',
    href: '/treatments/porcelain-veneers#consult',
    highlights: [
      'Pre-travel panoramic X-ray / CBCT review',
      'Clear two-stage timeline respecting healing biology',
      'Full itemized quote & airport-clinic transport',
    ],
  },
  {
    id: 'smile-plus-checkup',
    category: 'dental',
    title: 'Smile Veneers + Executive Health Checkup Combo',
    subtitle: 'Combine your 0.2mm smile transformation with a full-body VIP screening',
    city: 'Guangzhou · Foshan',
    duration: '7 Days / 6 Nights',
    audience: 'High-Efficiency Medical Travelers',
    priceLabel: 'Bundled Concierge Quote',
    image: '/images/veneers/style-square-round.webp',
    href: '/treatments/porcelain-veneers#consult',
    highlights: [
      'Optimized schedule combining lab veneer fabrication days with health screening',
      'Dedicated bilingual concierge & riverfront hotel',
      'Single visa-free trip covering both preventive health & smile esthetics',
    ],
  },

  // TCM & Sleep Wellness Tours
  {
    id: 'tcm-lingnan-restoration',
    category: 'tcm-sleep',
    title: 'Lingnan TCM Master Constitution & Moxibustion Immersion',
    subtitle: 'Pulse diagnosis, dragon-fire moxibustion, acupuncture & medicinal cuisine',
    city: 'Guangzhou · Foshan · Shunde',
    duration: '5–6 Days',
    audience: 'Burnout Recovery · Sub-Health · Preventive Wellness',
    priceLabel: 'Included in 6D Guangzhou Tour',
    image: '/images/wellness/tcm-consult.webp',
    href: '/tours/guangzhou-wellness-6d',
    featured: true,
    highlights: [
      'Pulse & tongue assessment cross-referenced with Western lab panels',
      'Tailored herbal diet (Food as Medicine) crafted to your constitution',
      'Gentle cultural pace in historic Lingnan gardens & tea houses',
    ],
  },
  {
    id: 'sleep-circadian-reset',
    category: 'tcm-sleep',
    title: 'Integrative Sleep Diagnostics & Slow-Travel Reset',
    subtitle: 'Hospital sleep evaluation paired with TCM calming therapy & riverfront rest',
    city: 'Guangzhou',
    duration: '5 Days / 4 Nights',
    audience: 'Chronic Insomnia · Executive Jet-Lag & Burnout',
    priceLabel: 'Custom Clinical Quote',
    image: '/images/wellness/hotel-baietan.webp',
    href: '/tours/guangzhou-wellness-6d#inquiry',
    highlights: [
      'Specialist sleep history evaluation & autonomic screening',
      'Acupuncture, meridian tuina & non-habit-forming recovery guidance',
      'Quiet Pearl River hotel environment with zero rushed group itineraries',
    ],
  },
];

export const TREATMENT_TRAVEL_CATEGORIES = [
  {
    title: 'Executive Checkup Tours',
    count: '3 Curated Routes',
    desc: 'VIP green-channel Western diagnostics paired with Lingnan culture and five-star comfort.',
    href: '/tours/guangzhou-wellness-6d',
    tag: 'Flagship',
  },
  {
    title: 'Dental & 0.2mm Veneer Tours',
    count: '4 Ceramic Tiers',
    desc: 'Digital smile design, trial-fit previews, and 65%+ savings compared with Singapore, Australia & the US.',
    href: '/treatments/porcelain-veneers',
    tag: 'High Demand',
  },
  {
    title: 'TCM & Sleep Wellness',
    count: 'Integrative Care',
    desc: 'Senior TCM pulse diagnosis, dragon-fire moxibustion, acupuncture, and tailored medicinal banquets.',
    href: '/tours/guangzhou-wellness-6d#day3',
    tag: 'Signature',
  },
  {
    title: 'Bilingual Medical Escort',
    count: '$399 / 8h Session',
    desc: 'On-demand hospital navigation, medical interpretation & report follow-up in Guangzhou and Foshan.',
    href: '/services/medical-escort',
    tag: 'Flexible Entry',
  },
];
