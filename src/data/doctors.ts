export interface DoctorProfile {
  id: string;
  name: string;
  nativeName?: string;
  title: string;
  specialty: string;
  filterGroup: 'Preventive & Cellular' | 'Cardiology & Stroke' | 'Surgery & Oncology' | 'Pharmacology';
  credentialBadge: string;
  city: string;
  hospital: string;
  languages: string[];
  experience: string;
  focus: string;
  photo: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'zhang-yu',
    name: 'Dr. Zhang Yu',
    nativeName: '张钰',
    title: 'Chief Expert · Cellular & Preventive Medicine',
    specialty: 'Cellular & Preventive Medicine',
    filterGroup: 'Preventive & Cellular',
    credentialBadge: 'U.S.-Licensed Physician · UPenn Fellow',
    city: 'Shanghai',
    hospital: 'Zhongshan & Ruijin Affiliated Preventive / Cellular Teams',
    languages: ['English-Speaking Coordinator', 'Mandarin'],
    experience: 'U.S.-licensed physician · Penn Medicine society member',
    focus: 'Preventive longevity diagnostics, blood purification protocols, cellular & regenerative medicine guidance.',
    photo: '/images/doctors/zhang-yu.webp',
  },
  {
    id: 'liu-yu',
    name: 'Dr. Liu Yu',
    nativeName: '刘羽',
    title: 'Director, International Medical Center · MD, PhD',
    specialty: 'Stroke & Cerebrovascular Disease',
    filterGroup: 'Cardiology & Stroke',
    credentialBadge: 'Harvard MGH Postdoc · 1,800 Cases/Yr',
    city: 'Zhuhai · Greater Bay Area',
    hospital: 'Xiangshan International Medical Center, Zhuhai People’s Hospital',
    languages: ['English-Speaking Coordinator', 'Mandarin'],
    experience: 'Associate Professor · ~1,800 neuro-interventional cases/year',
    focus: 'Cerebrovascular risk screening, minimally invasive neuro-intervention, international VIP executive consultation.',
    photo: '/images/doctors/liu-yu.webp',
  },
  {
    id: 'huo-wenxun',
    name: 'Dr. Huo Wenxun',
    title: 'Distinguished Consultant · General Surgery',
    specialty: 'General Surgery',
    filterGroup: 'Surgery & Oncology',
    credentialBadge: 'FRCSEd · World Chinese Medical Chair',
    city: 'Zhuhai · Greater Bay Area',
    hospital: 'Xiangshan International Medical Center, Zhuhai People’s Hospital',
    languages: ['English-Speaking Coordinator', 'Cantonese', 'Mandarin'],
    experience: 'FRCSEd · Chair, China–Portuguese International Medical Forum',
    focus: 'Complex general surgical consultations, multidisciplinary second opinions, international surgical pathways.',
    photo: '/images/doctors/huo-wenxun.webp',
  },
  {
    id: 'tan-guangheng',
    name: 'Dr. Tan Guangheng',
    title: 'Distinguished Consultant · Academic Surgery',
    specialty: 'Surgery & Academic Medicine',
    filterGroup: 'Surgery & Oncology',
    credentialBadge: 'Hong Kong Academy of Sciences · FRCS (UK)',
    city: 'Zhuhai · Hong Kong GBA',
    hospital: 'Xiangshan International Medical Center, Zhuhai People’s Hospital',
    languages: ['English-Speaking Coordinator', 'Cantonese', 'Mandarin'],
    experience: 'Fellow, Hong Kong Academy of Sciences · FRCS (UK) & FRCSEd',
    focus: 'Academic surgical evaluation, pediatric & complex hepatobiliary second opinions across the Greater Bay Area.',
    photo: '/images/doctors/tan-guangheng.webp',
  },
  {
    id: 'luo-guanghui',
    name: 'Dr. Luo Guanghui',
    title: 'Distinguished Consultant · Precision Oncology',
    specialty: 'Oncology & Precision Medicine',
    filterGroup: 'Surgery & Oncology',
    credentialBadge: 'Kiang Wu Chief Oncology Consultant · Macau',
    city: 'Zhuhai · Macau GBA',
    hospital: 'Xiangshan International Medical Center, Zhuhai People’s Hospital',
    languages: ['English-Speaking Coordinator', 'Cantonese', 'Mandarin'],
    experience: 'President, Macau Anti-Cancer Association · Precision Medicine Society',
    focus: 'Targeted oncology treatment reviews, genomic biomarker alignment, cross-border cancer care planning.',
    photo: '/images/doctors/luo-guanghui.webp',
  },
  {
    id: 'deng-xiwei',
    name: 'Dr. Deng Xiwei',
    title: 'Distinguished Consultant · Cardiology',
    specialty: 'Cardiovascular Medicine',
    filterGroup: 'Cardiology & Stroke',
    credentialBadge: 'ACC · ESC · ISC Fellow',
    city: 'Zhuhai · Greater Bay Area',
    hospital: 'Xiangshan International Medical Center, Zhuhai People’s Hospital',
    languages: ['English-Speaking Coordinator', 'Cantonese', 'Mandarin'],
    experience: 'Member of American College of Cardiology & European Society of Cardiology',
    focus: 'Preventive cardiology, coronary CTA evaluation, arrhythmia & heart-health optimization for executives.',
    photo: '/images/doctors/deng-xiwei.webp',
  },
  {
    id: 'zhu-yizhun',
    name: 'Dr. Zhu Yizhun',
    title: 'Distinguished Consultant · Clinical Pharmacology',
    specialty: 'Pharmacology & Drug Development',
    filterGroup: 'Pharmacology',
    credentialBadge: 'European Academy of Sciences & Arts',
    city: 'Zhuhai · Macau GBA',
    hospital: 'Xiangshan International Medical Center, Zhuhai People’s Hospital',
    languages: ['English-Speaking Coordinator', 'Mandarin'],
    experience: 'Vice President & Dean of Pharmacy, MUST · European Academy Fellow',
    focus: 'Evidence-based drug interaction reviews, innovative cardiovascular/metabolic pharmacotherapy guidance.',
    photo: '/images/doctors/zhu-yizhun.webp',
  },
  {
    id: 'lin-xianyi',
    name: 'Dr. Lin Xianyi',
    title: 'Distinguished Consultant · Interventional Cardiology',
    specialty: 'Interventional Cardiology',
    filterGroup: 'Cardiology & Stroke',
    credentialBadge: 'RCP (UK) · ACC Fellow · HK Heart Center',
    city: 'Hong Kong · Zhuhai GBA',
    hospital: 'Xiangshan International Medical Center, Zhuhai People’s Hospital',
    languages: ['English-Speaking Coordinator', 'Cantonese', 'Mandarin'],
    experience: 'Director, Asian Heart Center at Canossa Hospital (HK) · RCP (UK)',
    focus: 'Complex interventional cardiology second opinions, cross-border GBA & Hong Kong cardiac care.',
    photo: '/images/doctors/lin-xianyi.webp',
  },
];
