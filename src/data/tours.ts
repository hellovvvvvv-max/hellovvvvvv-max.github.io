export interface TourCard {
  id: string;
  category: 'flagship' | 'checkup' | 'dental' | 'tcm-sleep';
  title: string;
  subtitle: string;
  city: string;
  duration: string;
  hospitalRef: string;
  priceLabel: string;
  image: string;
  href: string;
  featured?: boolean;
  highlights: string[];
}

export const TOURS: TourCard[] = [
  // Flagship Greater Bay Area Signature Pair
  {
    id: 'guangzhou-wellness-6d',
    category: 'flagship',
    title: 'Guangzhou · Foshan · Shunde Executive Checkup & TCM Wellness',
    subtitle: 'VIP Western precision screening + senior TCM master therapy + Lingnan heritage',
    city: 'Guangzhou · Foshan · Shunde',
    duration: '6 Days / 5 Nights',
    hospitalRef: 'Foshan Fosun Chancheng Hospital VIP',
    priceLabel: 'From $2,899 USD / Person · 5N Sheraton Bai’E Tan',
    image: '/images/wellness/arrival-guangzhou.webp',
    href: '/tours/guangzhou-wellness-6d',
    featured: true,
    highlights: [
      'VIP green-channel Western screening + official bilingual report & 1-on-1 debrief',
      'Senior TCM pulse consultation, dragon-fire moxibustion, acupuncture & medicinal banquet',
      'Chen Clan Hall, Yongqing Fang, Foshan Lion Dance & Qinghui Garden by private chauffeur',
    ],
  },
  {
    id: 'porcelain-veneers-02mm',
    category: 'flagship',
    title: '0.2mm Ultra-Thin Porcelain Veneers · Bespoke Smile Design',
    subtitle: 'Enamel-preserving porcelain artistry in 4 transparent USD/CNY tiers with trial fit',
    city: 'Guangzhou · Greater Bay Area',
    duration: '4–6 Days (Single Trip)',
    hospitalRef: 'GBA Digital Esthetic Dental Partner Center',
    priceLabel: '~$1,520 – $5,100 USD / 16 pcs (Save 65%–85%)',
    image: '/images/veneers/hero-smile.webp',
    href: '/treatments/porcelain-veneers',
    featured: true,
    highlights: [
      '4 transparent ceramic tiers (Cast / Platinum / Enamel / Glaze) — zero hidden clinic markups',
      'Free remote smile photo pre-assessment via WhatsApp before booking flights',
      'Live mirror trial-fit checkpoint before final bonding + 90-day coordinator check-ins',
    ],
  },

  // Health Checkup Tours (9-City China Matrix)
  {
    id: 'gz-foshan-winter',
    category: 'checkup',
    title: 'Guangzhou & Foshan · Cantonese Culture + 17-Panel Checkup',
    subtitle: 'Half-day VIP screening + 5 nights downtown hotel + Foshan Ancestral Temple & Xiguan',
    city: 'Guangzhou & Foshan',
    duration: '6 Days / 5 Nights',
    hospitalRef: 'Foshan Fosun Chancheng / Guangzhou VIP Center',
    priceLabel: '$2,899 USD/person (Reg. $3,299)',
    image: '/images/wellness/hospital-vip.webp',
    href: '/tours/guangzhou-wellness-6d',
    featured: true,
    highlights: [
      '17-item precision executive checkup + bilingual physician debrief',
      '5 nights premium hotel with daily breakfast & private chauffeur',
      'Foshan Ancestral Temple, Nanfeng Ancient Kiln, Shamian & Pearl River cruise',
    ],
  },
  {
    id: 'beijing-pumch',
    category: 'checkup',
    title: 'Beijing · Imperial Heritage & PUMCH Premium Checkup',
    subtitle: 'Half-day screening coordination at Peking Union + Great Wall, Forbidden City & TCM pulse',
    city: 'Beijing',
    duration: '6 Days / 5 Nights',
    hospitalRef: 'Peking Union Medical College Hospital (PUMCH)',
    priceLabel: '$3,000 USD/person (+ hospital fee direct)',
    image: '/images/wellness/lingnan-culture.webp',
    href: '/#match-form',
    highlights: [
      'PUMCH International Dept. Standard Premium checkup coordination',
      '5 nights five-star Beijing hotel, private car & bilingual escort',
      'Mutianyu Great Wall (cable car), Summer Palace, Forbidden City & Tai Chi',
    ],
  },
  {
    id: 'shanghai-ruijin',
    category: 'checkup',
    title: 'Shanghai · Precision MRI/CT Checkup & Suzhou Gardens',
    subtitle: 'Ruijin Hospital Standard Premium diagnostics paired with The Bund & classical gardens',
    city: 'Shanghai & Suzhou',
    duration: '5 Days / 4 Nights',
    hospitalRef: 'Ruijin Hospital (Class A Tertiary)',
    priceLabel: 'Itemized Quote in 48h',
    image: '/images/wellness/hotel-baietan.webp',
    href: '/#match-form',
    highlights: [
      'Advanced MRI/CT screening at Shanghai Ruijin Hospital',
      'Bilingual medical escort & translated executive summary',
      'The Bund, Lujiazui, Yu Garden & Suzhou classical garden day trip',
    ],
  },
  {
    id: 'hangzhou-tea-tcm',
    category: 'checkup',
    title: 'Hangzhou · West Lake Tea Culture & TCM Checkup',
    subtitle: 'Executive physical + TCM constitution assessment + Longjing tea hills & Lingyin Temple',
    city: 'Hangzhou',
    duration: '6 Days / 5 Nights',
    hospitalRef: 'Zhejiang Provincial Hospital of TCM',
    priceLabel: 'Itemized Quote in 48h',
    image: '/images/wellness/lingnan-garden.webp',
    href: '/#match-form',
    highlights: [
      'Basic Executive Physical + senior TCM constitution consultation',
      'West Lake, Longjing Tea Village & Lingyin Temple serene itinerary',
      'Tailored dietary and seasonal wellness plan',
    ],
  },
  {
    id: 'chengdu-pandas',
    category: 'checkup',
    title: 'Chengdu · Giant Pandas, Checkup & Taoist Mountain Wellness',
    subtitle: 'Preventive diagnostics + gentle TCM therapy + Panda Base, Dujiangyan & Mt. Qingcheng',
    city: 'Chengdu',
    duration: '6 Days / 5 Nights',
    hospitalRef: 'Chengdu Class A Tertiary Partner',
    priceLabel: 'Itemized Quote in 48h',
    image: '/images/wellness/tcm-consult.webp',
    href: '/#match-form',
    highlights: [
      'Executive health checkup + restorative TCM bodywork',
      'Chengdu Giant Panda Base, Dujiangyan Irrigation & Mt. Qingcheng',
      'Private bilingual escort & non-spicy dining options',
    ],
  },
  {
    id: 'hainan-recovery',
    category: 'checkup',
    title: 'Hainan Island · Full Endoscopy Checkup & Tropical Recovery',
    subtitle: 'Painless endoscopy + PET-CT / rehab options paired with Sanya Bay & Wanning coastlines',
    city: 'Sanya & Boao, Hainan',
    duration: '10 Days / 9 Nights',
    hospitalRef: 'PLA General Hospital Hainan Branch',
    priceLabel: 'Itemized Quote in 48h',
    image: '/images/wellness/farewell-lounge.webp',
    href: '/#match-form',
    highlights: [
      'Full Premium checkup including painless endoscopy & advanced imaging',
      'Dedicated recovery days along Sanya Bay, Nanshan & coastal resorts',
      'Ideal for winter sun seekers & post-burnout restoration',
    ],
  },

  // Dental & Veneer Tours
  {
    id: 'dental-gz-veneers',
    category: 'dental',
    title: 'Guangzhou · 0.2mm Porcelain Veneers & Cantonese Gastronomy',
    subtitle: 'Flagship 4-tier enamel-preserving porcelain veneers with live trial fit & Shamian strolls',
    city: 'Guangzhou',
    duration: '4–6 Days (Single Trip)',
    hospitalRef: 'GBA Digital Dental Center / Guanghua Stomatological',
    priceLabel: 'From ~$1,520 USD / 16 pcs',
    image: '/images/veneers/tech-02mm-porcelain.webp',
    href: '/treatments/porcelain-veneers',
    featured: true,
    highlights: [
      'Cast ($1,520) · Platinum ($2,480) · Enamel ($3,720) · Glaze ($5,100) / 16 pcs',
      'Remote photo smile feasibility check before you book flights',
      'Private chauffeur, Shamian Island, morning dim sum & Pearl River views',
    ],
  },
  {
    id: 'dental-beijing-implants',
    category: 'dental',
    title: 'Beijing · Precision Dental Implants & Imperial Sights',
    subtitle: 'Two-trip biological implant protocol at Peking University Stomatology International Dept.',
    city: 'Beijing',
    duration: '7 Days / 6 Nights (Two Trips)',
    hospitalRef: 'Peking University School of Stomatology (PKUSS)',
    priceLabel: 'Implants $800–$1,800/tooth',
    image: '/images/veneers/style-square-round.webp',
    href: '/treatments/porcelain-veneers#consult',
    highlights: [
      'Direct-billed insurance friendly English-speaking PKUSS international clinic',
      'China VBP procurement pricing: 60%–75% lower than US/UK implant costs',
      'Temple of Heaven, Summer Palace, Mutianyu Great Wall & Hutongs',
    ],
  },
  {
    id: 'dental-shanghai-9th',
    category: 'dental',
    title: 'Shanghai · Conservative Crowns, Veneers & City Design',
    subtitle: 'Single-trip restorative esthetics coordinated near Shanghai Ninth People’s Hospital',
    city: 'Shanghai',
    duration: '7–10 Days (Single Trip)',
    hospitalRef: 'Shanghai Ninth People’s Hospital (~1,000 Dental Chairs)',
    priceLabel: 'Itemized Dental Plan ($150)',
    image: '/images/veneers/style-bunny-natural.webp',
    href: '/treatments/porcelain-veneers#consult',
    highlights: [
      'One of China’s 3 National Stomatological Medical Centers',
      'Conservative enamel-preserving preparation & master lab ceramic matching',
      'Former French Concession, Yu Garden & The Bund leisure pacing',
    ],
  },
  {
    id: 'dental-chengdu-allon4',
    category: 'dental',
    title: 'Chengdu · All-on-4 Full-Arch Implants & Pandas',
    subtitle: 'Fixed temporary bridge fitted within days — never fly home without teeth',
    city: 'Chengdu',
    duration: '10–12 Days (Two Trips)',
    hospitalRef: 'West China Hospital of Stomatology (Sichuan Univ.)',
    priceLabel: 'All-on-4 $8,000–$14,000/arch',
    image: '/images/veneers/style-shape-library.webp',
    href: '/treatments/porcelain-veneers#consult',
    highlights: [
      'Compare $8k–$14k/arch vs $24k–$50k in the United States',
      '4–6 implants placed + fixed provisional bridge within days',
      'Gentle recovery days at teahouses, Wenshu Monastery & Panda Base',
    ],
  },
  {
    id: 'dental-shenzhen-hk',
    category: 'dental',
    title: 'Shenzhen · Express Dental Care From Hong Kong',
    subtitle: 'Fast 4-day checkup, Invisalign ($2.5k–$5.5k) & general restorative dentistry',
    city: 'Shenzhen (48m from HK)',
    duration: '4 Days / 3 Nights',
    hospitalRef: 'HKU-Shenzhen Hospital / Shenzhen Stomatology',
    priceLabel: 'Itemized Quote in 48h',
    image: '/images/veneers/style-bunny-fang.webp',
    href: '/treatments/porcelain-veneers#consult',
    highlights: [
      'Ideal for Hong Kong, Singapore & short-haul GBA visitors',
      'Same-week digital CBCT scans, cleanings, crowns & Invisalign planning',
      'Shenzhen Bay Park, OCT Loft & direct cross-border car transfers',
    ],
  },

  // Sleep & TCM Wellness Retreats
  {
    id: 'tcm-lingnan-master',
    category: 'tcm-sleep',
    title: 'Guangdong · Senior TCM Master, Dragon-Fire Moxibustion & Shunde Cuisine',
    subtitle: 'Pulse diagnosis cross-referenced with Western labs + bespoke Food-as-Medicine banquet',
    city: 'Guangzhou · Foshan · Shunde',
    duration: '6 Days / 5 Nights',
    hospitalRef: 'Foshan Fosun Chancheng + Lingnan TCM Pavilion',
    priceLabel: 'Included in 6D Guangzhou Tour',
    image: '/images/wellness/tcm-consult.webp',
    href: '/tours/guangzhou-wellness-6d',
    featured: true,
    highlights: [
      'Western checkup biomarkers integrated with senior TCM pulse & tongue review',
      'Dragon-fire moxibustion, classical acupuncture & meridian tuina therapy',
      'Qinghui Garden serenity + custom Shunde herbal dining',
    ],
  },
  {
    id: 'sleep-hangzhou-cbti',
    category: 'tcm-sleep',
    title: 'Hangzhou · Morning Light Reset & Evidence-Based CBT-I Sleep Retreat',
    subtitle: '2 days outdoor jet-lag reset → clinical sleep workup → first-line CBT-I & optional TCM',
    city: 'Hangzhou',
    duration: '6 Days / 5 Nights',
    hospitalRef: 'Zhejiang TCM & Sleep Medicine Specialists',
    priceLabel: 'Itemized Quote in 48h',
    image: '/images/wellness/lingnan-garden.webp',
    href: '/#match-form',
    highlights: [
      'Clinically timed itinerary: morning tea tasting only to protect night melatonin',
      'First-line CBT-I (Cognitive Behavioral Therapy for Insomnia) launch + remote follow-up',
      'Quiet West Lake hotel, Su Causeway & Yunqi Bamboo Trail walks',
    ],
  },
  {
    id: 'sleep-guilin-yangshuo',
    category: 'tcm-sleep',
    title: 'Guilin & Yangshuo · Karst River Slow Travel & Sleep Acupuncture',
    subtitle: 'Guangzhou sleep assessment followed by restorative Li River & Yulong Valley slow pacing',
    city: 'Guangzhou · Guilin · Yangshuo',
    duration: '7 Days / 6 Nights',
    hospitalRef: 'Guangzhou Sleep & TCM Specialist Clinic',
    priceLabel: 'Itemized Quote in 48h',
    image: '/images/wellness/medicinal-cuisine.webp',
    href: '/#match-form',
    highlights: [
      'Sleep apnea & autonomic screening in Guangzhou before karst river recovery',
      'Acupuncture & non-habit-forming circadian recovery protocol',
      'Li River cruise, bamboo rafting & unhurried countryside cycling',
    ],
  },
];

export const CHECKUP_TIERS = [
  { name: 'Basic Executive Physical', days: '1 Day', usd: '$600 – $1,000', desc: 'Core blood panels, metabolic/lipid markers, ECG, abdominal & thyroid ultrasound.' },
  { name: 'Standard Premium', days: '1–2 Days', usd: '$1,200 – $2,000', desc: 'Expanded oncology markers, low-dose chest CT, echocardiography & bilingual debrief.' },
  { name: 'Full Premium + Endoscopy', days: '2–3 Days', usd: '$2,500 – $4,500', desc: 'Adds painless gastroscopy/colonoscopy, targeted MRI/PET-CT & next-gen screening.' },
  { name: 'Ultra-Premium Longevity', days: '3–5 Days', usd: '$5,500 – $9,000', desc: 'Whole-body MRI, coronary CTA, genomic profiling & joint Western–TCM longevity plan.' },
];

export const FRONTIER_METRICS = [
  { value: 'Jan 2025', label: 'First NMPA-Approved MSC Drug', detail: 'Ruibosheng (amimestrocel) approved in China for steroid-refractory acute GVHD.' },
  { value: '2,794', label: 'Registered Stem Cell Trials', detail: 'ChiCTR-registered clinical studies (+42% YoY growth in 2024 across Class A hospitals).' },
  { value: '4 CAR-T', label: 'NMPA-Approved Cell Therapies', detail: 'Yikaida, Carteyva, Fukerui & Yuanruida — $60k–$140k vs $400k–$600k in the US.' },
  { value: '103 / 24', label: 'Partner Hospitals & Cities', detail: 'Vetted Class A tertiary & international medical wings spanning 17 Chinese provinces.' },
];

export const LONG_COVID_PACKAGES = [
  { code: '01', name: 'Comprehensive Multi-System Workup', price: '$1,400 – $2,800', detail: 'ECG, echocardiography, pulmonary function, 6MWT, chest CT, HUTT/MoCA & bilingual report.' },
  { code: '02', name: 'Cardiovascular & Autonomic (POTS)', price: '$650 – $1,800', detail: 'Targeted autonomic testing, Holter monitoring & specialist cardiology review.' },
  { code: '03', name: 'Pulmonary & Fatigue Rehabilitation', price: '$1,200 – $2,500', detail: 'Structured 4-week respiratory rehabilitation paired with gentle TCM recovery.' },
  { code: '04', name: 'Stem Cell / Exosome Reference Tiers', price: '$6,000 – $28,000', detail: 'Exosomes ($6k–$15k) · Autologous MSC ($8.4k–$24k vs $30k–$80k US) · 12-mo follow-up.' },
];
