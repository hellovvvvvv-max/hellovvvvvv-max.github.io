export interface CityPageData {
  slug: string;
  name: string;
  regionLabel: string;
  airportCode: string;
  headline: string;
  description: string;
  heroImage: string;
  highlights: string[];
  flagshipHospitals: { name: string; focus: string }[];
  popularPrograms: { title: string; price: string; days: string; href: string }[];
  visaNote: string;
  faqs: { q: string; a: string }[];
}

export const CITIES: CityPageData[] = [
  {
    slug: 'guangzhou',
    name: 'Guangzhou',
    regionLabel: 'Greater Bay Area Flagship Hub · Guangdong',
    airportCode: 'Guangzhou Baiyun International Airport (CAN)',
    headline: 'Medical Travel, Executive Checkups & 0.2mm Porcelain Veneers in Guangzhou (2026)',
    description:
      'Complete 2026 international patient guide to Guangzhou, China: VIP health checkups, 0.2mm ultra-thin porcelain veneers from ~$1,520 USD, Zhongshan Ophthalmic eye surgery, Lingnan TCM wellness, and $399 bilingual escorts.',
    heroImage: '/images/wellness/arrival-guangzhou.webp',
    highlights: [
      'Direct international hub (CAN) with nonstop flights from Singapore, Kuala Lumpur, Bangkok, Sydney, Melbourne, Moscow & Dubai — plus 48-minute high-speed rail from Hong Kong.',
      'Flagship base for our 6-Day Executive Checkup + TCM Wellness Tour (Four Points by Sheraton Bai’E Tan) and 4–6 day 0.2mm porcelain veneers.',
      'Home to leading national specialty hospitals including Zhongshan Ophthalmic Center, Sun Yat-sen Guanghua Stomatological Hospital, and Guangdong Provincial Hospital of TCM.',
    ],
    flagshipHospitals: [
      { name: 'Foshan Fosun Chancheng Hospital (Guangzhou–Foshan Metro)', focus: 'VIP green-channel full-body screening & bilingual debrief' },
      { name: 'GBA Digital Esthetic Dental Partner Center', focus: '0.2mm ultra-thin porcelain veneers across 4 fixed USD/CNY tiers' },
      { name: 'Zhongshan Ophthalmic Center (Sun Yat-sen Univ.)', focus: 'China’s #1 ophthalmology center for AI-mapped refractive & eye surgery' },
      { name: 'Hospital of Stomatology, Sun Yat-sen Univ. (Guanghua)', focus: 'Public tertiary dental implants, crowns & complex restorative care' },
    ],
    popularPrograms: [
      { title: '6-Day Guangzhou Executive Checkup + TCM Wellness', price: 'From $2,899 USD', days: '6 Days / 5 Nights', href: '/tours/guangzhou-wellness-6d' },
      { title: '0.2mm Ultra-Thin Porcelain Veneers (16 pcs)', price: '~$1,520 – $5,100 USD', days: '4 – 6 Days', href: '/treatments/porcelain-veneers' },
      { title: 'Bilingual Medical Escort (EN / RU / ZH)', price: '$399 USD / 8h', days: '1 Day On-Demand', href: '/services/medical-escort' },
    ],
    visaNote: 'Eligible for 30-day visa-free entry (SG/MY/AU/TH/EU/JP/KR) and 240-hour (10-day) visa-free transit via CAN (US/UK/CA/RU/ID & 50+ nationalities).',
    faqs: [
      {
        q: 'Can Canton Fair business visitors fit a VIP checkup or veneers into their Guangzhou trip?',
        a: 'Yes. Morning VIP health checkups finish in half a day (08:00–12:00) with zero public queues, and 0.2mm porcelain veneers fit neatly into a 4–6 day Canton Fair business stay.',
      },
      {
        q: 'How do I get from Hong Kong Airport to Guangzhou for medical appointments?',
        a: 'Either take the 48-minute high-speed train from Hong Kong West Kowloon to Guangzhou South/East or book door-to-door private cross-border chauffeur pickup through our concierge.',
      },
    ],
  },
  {
    slug: 'foshan',
    name: 'Foshan',
    regionLabel: 'Greater Bay Area Wellness & Heritage Core · Guangdong',
    airportCode: '45 mins from Guangzhou Baiyun Airport (CAN)',
    headline: 'VIP Health Checkups & Lingnan TCM Wellness in Foshan & Shunde (2026)',
    description:
      'Explore VIP green-channel precision health checkups at Foshan Fosun Chancheng Hospital paired with authentic Lingnan TCM therapies, Ancestral Temple Lion Dance, and Shunde UNESCO gastronomy.',
    heroImage: '/images/wellness/hospital-vip.webp',
    highlights: [
      'Direct Guangzhou–Foshan metro link — just 35–45 minutes by private VIP car from Four Points by Sheraton Guangzhou Bai’E Tan.',
      'Anchors our 6-Day Greater Bay Area Wellness Journey with single-morning VIP screening, senior TCM pulse therapy, and custom Shunde medicinal dining.',
      'Combines calm medical infrastructure with Foshan Ancestral Temple, Ip Man Hall, Lingnan Tiandi, and Ming-era Qinghui Garden.',
    ],
    flagshipHospitals: [
      { name: 'Foshan Fosun Chancheng Hospital', focus: '1,200+ bed Class A Tertiary flagship with international VIP green channel' },
      { name: 'Lingnan Integrative TCM Pavilion', focus: 'Pulse diagnosis, dragon-fire moxibustion, acupuncture & Food-as-Medicine' },
    ],
    popularPrograms: [
      { title: '6-Day Guangzhou · Foshan · Shunde Wellness Tour', price: 'From $2,899 USD', days: '6 Days / 5 Nights', href: '/tours/guangzhou-wellness-6d' },
      { title: 'Foshan Fosun VIP Checkup Bilingual Escort', price: '$399 USD / 8h', days: '1 Day', href: '/services/medical-escort' },
    ],
    visaNote: 'Fully covered within Guangdong’s 240-hour visa-free transit zone and China’s 30-day visa-free entry policy.',
    faqs: [
      {
        q: 'Do I stay in Foshan or Guangzhou during the Foshan Fosun Chancheng checkup?',
        a: 'Guests typically stay all 5 nights along the Pearl River at Four Points by Sheraton Guangzhou Bai’E Tan and ride by private VIP chauffeur (35–45 min) for morning screening and Foshan cultural visits.',
      },
    ],
  },
  {
    slug: 'beijing',
    name: 'Beijing',
    regionLabel: 'National Tertiary Referral Capital · Northern China',
    airportCode: 'Beijing Capital (PEK) & Daxing (PKX)',
    headline: 'Beijing Medical Tourism: PUMCH, Fuwai, Tiantan & PKUSS Dental Guide (2026)',
    description:
      'Coordinated international access to China’s top-ranked Beijing Class A tertiary hospitals — Peking Union (PUMCH), Fuwai Cardiac Center, Tiantan Neurosurgery, and Peking University Dental Implants.',
    heroImage: '/images/wellness/lingnan-culture.webp',
    highlights: [
      'Home to China’s #1 comprehensive hospital (PUMCH), the world’s largest cardiovascular center (Fuwai), and Asia’s neurosurgery leader (Tiantan).',
      'Curated 6-Day Beijing Culture, Wellness & PUMCH Premium Checkup tour ($3,000 USD/person + direct hospital fee).',
      'Peking University School of Stomatology (PKUSS) International Dept. offers English-speaking implant care at China VBP pricing ($800–$1,800/tooth).',
    ],
    flagshipHospitals: [
      { name: 'Peking Union Medical College Hospital (PUMCH)', focus: 'Ranked #1 in China · 1,800 beds · Complex diagnostics & executive checkups' },
      { name: 'Fuwai Hospital, CAMS', focus: '15,000 cardiac surgeries & 50,000 interventions/year · 1,200 beds' },
      { name: 'Beijing Tiantan Hospital', focus: 'Neurosurgery, Gamma Knife radiosurgery & BCI research · 1,650 beds' },
      { name: 'Peking University School of Stomatology (PKUSS)', focus: 'National Stomatological Center · Implants & restorative dentistry' },
    ],
    popularPrograms: [
      { title: 'Beijing 6-Day PUMCH Checkup & Imperial Heritage', price: '$3,000 USD + hospital fee', days: '6 Days / 5 Nights', href: '/#journeys-hub' },
      { title: 'Beijing Dental Implants (PKUSS)', price: '$800 – $1,800 / implant', days: 'Two Short Visits', href: '/guides/dental-implants-all-on-4-china-cost-guide-2026' },
      { title: 'Beijing Bilingual Medical Escort', price: '$399 USD / 8h', days: '1 Day On-Demand', href: '/services/medical-escort' },
    ],
    visaNote: 'PEK and PKX both support China’s 240-hour (10-day) visa-free transit plus 30-day visa-free entry for eligible nationalities.',
    faqs: [
      {
        q: 'Can foreigners book appointments directly at PUMCH or Fuwai Hospital?',
        a: 'International wings accept foreign passports, but registration systems operate primarily in Chinese with tight specialist quotas. Our bilingual coordinators secure slots ahead of travel and translate all prior DICOM/lab files.',
      },
    ],
  },
  {
    slug: 'shanghai',
    name: 'Shanghai',
    regionLabel: 'East China International Clinical Hub',
    airportCode: 'Shanghai Pudong (PVG) & Hongqiao (SHA)',
    headline: 'Shanghai Medical Travel: Ruijin, Huashan, Ninth People’s & Preventive Care (2026)',
    description:
      'International patient coordination in Shanghai across Ruijin Hospital precision checkups, Huashan Endocrinology, Shanghai Ninth People’s Hospital dentistry & orthopedics, and cellular longevity specialists.',
    heroImage: '/images/wellness/hotel-baietan.webp',
    highlights: [
      'Direct coordination with Shanghai’s benchmark tertiary institutions including Ruijin, Huashan, Zhongshan, Sixth People’s, and Ninth People’s Hospital.',
      'Home base of Dr. Zhang Yu (U.S.-licensed physician · Cellular & Preventive Medicine).',
      'Seamless 5-day precision MRI/CT screening itineraries paired with The Bund, Former French Concession, and Suzhou classical gardens.',
    ],
    flagshipHospitals: [
      { name: 'Ruijin Hospital', focus: 'Standard Premium MRI/CT executive checkups & regenerative pathways' },
      { name: 'Huashan Hospital', focus: 'Endocrinology, neurology, dermatology & international outpatient care' },
      { name: 'Shanghai Ninth People’s Hospital', focus: 'National Stomatological Center (~1,000 dental chairs) & orthopedic rehab' },
    ],
    popularPrograms: [
      { title: 'Shanghai 5-Day Precision Checkup & Suzhou Gardens', price: 'Itemized 48h Quote', days: '5 Days / 4 Nights', href: '/#journeys-hub' },
      { title: 'Shanghai Crowns & Veneers Tour (9th People’s)', price: 'Custom Dental Plan', days: '7 – 10 Days', href: '/treatments/porcelain-veneers' },
      { title: 'Shanghai Bilingual Medical Escort', price: '$399 USD / 8h', days: '1 Day On-Demand', href: '/services/medical-escort' },
    ],
    visaNote: 'PVG & SHA support 240-hour visa-free transit across Shanghai, Jiangsu & Zhejiang plus 30-day visa-free entry.',
    faqs: [
      {
        q: 'Which Shanghai hospitals are best for dental crowns or endocrinology?',
        a: 'Shanghai Ninth People’s Hospital is one of China’s three National Stomatological Centers, while Huashan and Shanghai Sixth People’s Hospital are widely respected for endocrinology and metabolic evaluations.',
      },
    ],
  },
  {
    slug: 'shenzhen',
    name: 'Shenzhen',
    regionLabel: 'Hong Kong Border Express Medical Gateway · Guangdong',
    airportCode: 'Shenzhen Bao’an (SZX) · 18 mins HSR from Hong Kong',
    headline: 'Shenzhen & Hong Kong Cross-Border Medical & Express Dental Guide (2026)',
    description:
      'Fast cross-border healthcare in Shenzhen — 1-hour walk-in diagnostics, HKU-Shenzhen Hospital international care, express dental checkups, and seamless access to Guangzhou 0.2mm veneers.',
    heroImage: '/images/wellness/farewell-lounge.webp',
    highlights: [
      'Just 18 minutes by high-speed rail from Hong Kong West Kowloon — ideal for Hong Kong residents, expats, and HKG-arriving travelers.',
      'Featured in real uncut YouTube footage where visiting British patients completed consultation, testing, and medication pickup in 1 hour.',
      'Pairs effortlessly with 48-minute HSR connection to Guangzhou for 0.2mm porcelain veneers or 6-day Foshan VIP checkup + TCM.',
    ],
    flagshipHospitals: [
      { name: 'HKU-Shenzhen Hospital', focus: 'Hong Kong–Mainland co-managed international clinical governance' },
      { name: 'Shenzhen Stomatology Partner Network', focus: 'Express 4-day checkups, Invisalign ($2.5k–$5.5k) & restorative care' },
    ],
    popularPrograms: [
      { title: 'Shenzhen 4-Day Express Dental & Checkup Trip', price: 'Itemized 48h Quote', days: '4 Days / 3 Nights', href: '/guides/hong-kong-to-guangzhou-dental-checkup-guide-2026' },
      { title: 'Shenzhen Bilingual Medical Escort', price: '$399 USD / 8h', days: '1 Day', href: '/services/medical-escort' },
    ],
    visaNote: 'Direct access from Hong Kong via West Kowloon HSR, Lo Wu, Futian, or Shenzhen Bay ports under 30-day visa-free or 240-hour transit policies.',
    faqs: [
      {
        q: 'Can I combine Shenzhen express visits with Guangzhou porcelain veneers?',
        a: 'Yes. Guangzhou and Shenzhen are connected by frequent 30–50 minute high-speed trains, and our private chauffeur coordinates seamless transfers across the Greater Bay Area.',
      },
    ],
  },
  {
    slug: 'chengdu',
    name: 'Chengdu',
    regionLabel: 'Southwest Dental Implant & Slow-Wellness Capital · Sichuan',
    airportCode: 'Chengdu Tianfu International Airport (TFU)',
    headline: 'Chengdu Medical Tourism: West China Stomatology All-on-4 & Panda Wellness (2026)',
    description:
      'Discover All-on-4 full-arch dental implants ($8,000–$14,000) at West China Hospital of Stomatology, TCM wellness checkups, and restorative slow travel in Chengdu.',
    heroImage: '/images/wellness/lingnan-garden.webp',
    highlights: [
      'Home to West China Hospital of Stomatology (Sichuan University) — widely regarded as China’s cradle of modern dentistry and #1 stomatology center.',
      'Full-arch All-on-4 implant protocols ($8k–$14k vs $24k–$50k US) include fixed provisional bridges within days so you never travel home without teeth.',
      'Relaxed teahouse culture, Giant Panda Research Base, Mt. Qingcheng, and Dujiangyan make post-visit recovery unhurried.',
    ],
    flagshipHospitals: [
      { name: 'West China Hospital of Stomatology', focus: 'National Stomatological Center · Full-arch All-on-4 & complex prosthodontics' },
      { name: 'Chengdu Tertiary Wellness & Sleep Partners', focus: 'Executive checkups, CBT-I sleep recovery & gentle TCM' },
    ],
    popularPrograms: [
      { title: 'Chengdu All-on-4 Full-Arch Implants & Pandas', price: '$8,000 – $14,000 / arch', days: 'Two Short Visits', href: '/guides/dental-implants-all-on-4-china-cost-guide-2026' },
      { title: 'Chengdu 6-Day Checkup, Pandas & Mt. Qingcheng', price: 'Itemized 48h Quote', days: '6 Days / 5 Nights', href: '/#journeys-hub' },
    ],
    visaNote: 'Chengdu Tianfu (TFU) supports China’s 240-hour (10-day) visa-free transit and 30-day visa-free entry for eligible nationalities.',
    faqs: [
      {
        q: 'Will I have to eat spicy Sichuan food during dental recovery in Chengdu?',
        a: 'Never. Our coordinators arrange gentle, soft, non-spicy recovery menus tailored for dental implant and preventive checkup guests.',
      },
    ],
  },
];
