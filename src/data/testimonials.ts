export interface TestimonialItem {
  id: string;
  quote: string;
  patientLabel: string;
  origin: string;
  program: string;
  comparisonNote: string;
  rating: number;
  isIllustrative?: boolean;
}

/**
 * 口碑评价结构化数据（标注示例结构，方便上线后逐步替换为真实脱敏客户反馈）
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'I sent a smile photo from Singapore and received a transparent ceramic tier breakdown within a day. Seeing the trial fit in the mirror before final bonding made me feel completely in control.',
    patientLabel: 'M. Tan, 31',
    origin: 'Singapore',
    program: '0.2mm Porcelain Veneers · Platinum Ceramic',
    comparisonNote: 'Quoted SGD 19,000+ locally vs ~$2,480 USD (16 pcs) in Guangzhou',
    rating: 5,
    isIllustrative: true,
  },
  {
    id: 't2',
    quote:
      'At Foshan Fosun Chancheng Hospital we finished a comprehensive checkup in one morning with zero queues. Having both a Western physician and a TCM specialist review our bilingual report together was unlike anything back home.',
    patientLabel: 'D. & S. Miller, 54',
    origin: 'Melbourne, Australia',
    program: '6-Day Guangzhou Checkup & Lingnan Wellness',
    comparisonNote: 'Completed full diagnostics + 5 nights riverfront stay during 30-day visa-free entry',
    rating: 5,
    isIllustrative: true,
  },
  {
    id: 't3',
    quote:
      'I only needed a bilingual coordinator for two specialist consultations in Guangzhou. The $399 escort handled registration, translated every lab nuance, and sent an organized English summary the next morning.',
    patientLabel: 'R. Lim, 42',
    origin: 'Kuala Lumpur, Malaysia',
    program: 'Bilingual Medical Escort (1 Session)',
    comparisonNote: 'Zero language barrier across hospital registration, imaging & specialist visit',
    rating: 5,
    isIllustrative: true,
  },
  {
    id: 't4',
    quote:
      'Having Russian-English bilingual support from Baiyun Airport through our medical screening and Shunde culinary tour removed every worry for my parents. Everything was calm, punctual, and well-paced.',
    patientLabel: 'E. Sokolova, 46',
    origin: 'Moscow, Russia',
    program: '6-Day Private Wellness & TCM Journey',
    comparisonNote: 'Dedicated private chauffeur, bilingual medical escort & personalized herbal meals',
    rating: 5,
    isIllustrative: true,
  },
];

export interface CaseHighlight {
  badge: string;
  title: string;
  summary: string;
  metric: string;
  sourceNote: string;
}

export const PATIENT_CASES: CaseHighlight[] = [
  {
    badge: 'Preventive Diagnostics',
    title: 'Half-Day VIP Full-Body Screening Without Multi-Month Waitlists',
    summary:
      'Overseas executives often wait 6–14 weeks at home for specialist imaging and blood panels. Our VIP green channel in Guangzhou/Foshan completes multi-department screening in a single morning with bilingual review.',
    metric: '1 Morning · Same-Week Bilingual Debrief',
    sourceNote: 'Standard Foshan Fosun Chancheng VIP Protocol',
  },
  {
    badge: 'Esthetic Dentistry',
    title: '0.2mm Enamel-Preserving Smile Design With Live Trial Fit',
    summary:
      'Instead of aggressive tooth grinding or opaque white blocks, layered 0.2mm porcelain veneers are shaped to facial geometry and previewed in-mouth before final bonding — at 65%–75% lower cost than SG/AU/US clinics.',
    metric: '0.2mm Thin · 4 Transparent Ceramic Tiers',
    sourceNote: 'GBA Digital Esthetic Dental Protocol',
  },
  {
    badge: 'Integrative TCM + Culture',
    title: 'Western Biomarkers Paired With Authentic Lingnan TCM Restoration',
    summary:
      'After reviewing Western lab results, senior TCM practitioners tailor pulse diagnosis, dragon-fire moxibustion, acupuncture, and medicinal dinners — balanced with relaxed Lingnan gardens and Shunde gastronomy.',
    metric: '6 Days / 5 Nights · Private Chauffeur Pace',
    sourceNote: 'Guangzhou · Foshan · Shunde Flagship Route',
  },
];
