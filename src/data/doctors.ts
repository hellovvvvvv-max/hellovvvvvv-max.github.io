export interface DoctorProfile {
  id: string;
  name: string;
  title: string;
  specialty: string;
  city: string;
  hospital: string;
  languages: string[];
  experience: string;
  focus: string;
  initials: string;
  accent: string;
  isTemplateProfile?: boolean;
}

/**
 * 专家医生网络数据（集中抽离，方便上线前直接替换为真实签约合作医生档案）
 */
export const DOCTORS: DoctorProfile[] = [
  {
    id: 'gz-checkup-lead',
    name: 'Dr. Lin Wei-Chen, MD',
    title: 'Senior Chief Physician · Preventive & Internal Medicine',
    specialty: 'Executive Health Checkup',
    city: 'Guangzhou / Foshan',
    hospital: 'Foshan Fosun Chancheng Hospital (VIP Health Center)',
    languages: ['English', 'Mandarin', 'Cantonese'],
    experience: '22+ years clinical & executive diagnostics',
    focus: 'Comprehensive multi-organ screening, cardiovascular risk profiling, bilingual 1-on-1 report debriefing.',
    initials: 'LW',
    accent: '#0F766E',
    isTemplateProfile: true,
  },
  {
    id: 'gz-tcm-master',
    name: 'Prof. Chen Ming-Yuan, TCM',
    title: 'Senior TCM Practitioner · Constitution & Preventive Care',
    specialty: 'TCM Wellness',
    city: 'Guangzhou / Foshan',
    hospital: 'Greater Bay Area Integrative TCM Pavilion',
    languages: ['Mandarin', 'Cantonese', 'English via Medical Interpreter'],
    experience: '28+ years Lingnan TCM heritage practice',
    focus: 'Pulse & tongue constitution assessment, dragon-fire moxibustion, meridian therapy & personalized medicinal diet.',
    initials: 'CM',
    accent: '#B07D3B',
    isTemplateProfile: true,
  },
  {
    id: 'gz-veneer-director',
    name: 'Dr. Sophie Huang, DDS, MSc',
    title: 'Esthetic Prosthodontics Director · Digital Smile Design',
    specialty: 'Dental Veneers',
    city: 'Guangzhou',
    hospital: 'GBA Esthetic Smile Atelier Partner Clinic',
    languages: ['English', 'Mandarin', 'Cantonese'],
    experience: '15+ years minimally invasive porcelain veneers',
    focus: '0.2mm enamel-preserving ceramic veneers, facial-proportion smile line mapping & trial mock-up previews.',
    initials: 'SH',
    accent: '#0A2E3F',
    isTemplateProfile: true,
  },
  {
    id: 'gz-sleep-neuro',
    name: 'Dr. Alex Zhou, MD, PhD',
    title: 'Associate Chief Physician · Sleep & Autonomic Medicine',
    specialty: 'Sleep & Recovery',
    city: 'Guangzhou',
    hospital: 'Guangzhou Tertiary Partner Medical Center',
    languages: ['English', 'Mandarin'],
    experience: '16+ years sleep diagnostics & CBT-I',
    focus: 'Polysomnography interpretation, circadian rhythm recovery & integrative stress-sleep programs.',
    initials: 'AZ',
    accent: '#275D7A',
    isTemplateProfile: true,
  },
  {
    id: 'gz-cardio-intl',
    name: 'Dr. Grace Tan, MD',
    title: 'Senior Consultant · Cardiology & Longevity',
    specialty: 'Cardiology',
    city: 'Guangzhou / Shenzhen',
    hospital: 'Greater Bay Area International Medical Dept.',
    languages: ['English', 'Mandarin', 'Malay'],
    experience: '19+ years preventive cardiology',
    focus: 'Coronary CTA review, lipid & metabolic longevity protocols for international executives.',
    initials: 'GT',
    accent: '#155E63',
    isTemplateProfile: true,
  },
  {
    id: 'gz-ortho-rehab',
    name: 'Dr. Victor He, MD',
    title: 'Chief Specialist · Sports Orthopedics & Joint Rehab',
    specialty: 'Orthopedics & Rehab',
    city: 'Guangzhou',
    hospital: 'Guangzhou Class A Tertiary Orthopedic Network',
    languages: ['English', 'Mandarin', 'Russian via Medical Interpreter'],
    experience: '18+ years sports injury & joint care',
    focus: 'MRI second opinions, minimally invasive joint care & structured physical rehabilitation plans.',
    initials: 'VH',
    accent: '#3B5978',
    isTemplateProfile: true,
  },
];
