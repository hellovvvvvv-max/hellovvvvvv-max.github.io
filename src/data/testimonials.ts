export interface TestimonialItem {
  id: string;
  quote: string;
  patientLabel: string;
  hospital: string;
  program: string;
  savingsBadge: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'hassan',
    quote:
      'One-hour HBV specialist consult, FibroScan, and viral load results the exact same week. Tenofovir TAF cost $15/month instead of $1,800 back home — the international wing was busy, but having a bilingual escort kept everything calm.',
    patientLabel: 'Hassan A.',
    hospital: 'Class A Tertiary Hepatology Dept.',
    program: 'Specialist Consultation & Medication',
    savingsBadge: '$15/mo vs $1,800 US',
    rating: 5,
  },
  {
    id: 'david',
    quote:
      'Pre-op AI corneal topography and retinal mapping at Zhongshan Ophthalmic Center were more thorough than anything I experienced in California. 20/15 vision the very next morning for $1,800 instead of $5,200.',
    patientLabel: 'David K.',
    hospital: 'Zhongshan Ophthalmic Center, Guangzhou',
    program: 'Refractive Laser Eye Surgery',
    savingsBadge: '$1,800 vs $5,200 California',
    rating: 5,
  },
  {
    id: 'veneer-sg',
    quote:
      'I sent a smile photo from Singapore and got a clear 4-tier ceramic quote the same day. Previewing the 0.2mm trial fit in natural light before bonding gave me complete peace of mind — at a fraction of Orchard Road quotes.',
    patientLabel: 'M. Tan · Singapore',
    hospital: 'GBA Digital Esthetic Dental Partner',
    program: '0.2mm Porcelain Veneers (Platinum)',
    savingsBadge: '~$2,480 vs SGD 19,000+ SG',
    rating: 5,
  },
  {
    id: 'karen',
    quote:
      'Huashan Hospital Endocrinology set up a careful three-step Tirzepatide titration plan — and their baseline thyroid ultrasound caught a nodule nobody had flagged before. Saving around $1,100 every month.',
    patientLabel: 'Karen P.',
    hospital: 'Huashan Hospital Endocrinology',
    program: 'Metabolic & Endocrine Care',
    savingsBadge: 'Saved ~$1,100 / Month',
    rating: 5,
  },
  {
    id: 'ingrid',
    quote:
      'The surgeon at Shanghai Ninth People’s Hospital was refreshingly honest about clinical evidence levels for autologous BMAC knee therapy and mapped a realistic 12-month rehab plan. By month 4, my pain dropped from 7 to 2.',
    patientLabel: 'Ingrid S.',
    hospital: 'Shanghai Ninth People’s Hospital',
    program: 'Orthopedic Regenerative Rehab',
    savingsBadge: 'Pain Score 7 → 2 (Month 4)',
    rating: 5,
  },
  {
    id: 'anna',
    quote:
      'Guang’anmen Hospital cross-checked every herbal ingredient against my existing antidepressant before starting 12 acupuncture sessions and Suanzaoren formula. My PSQI insomnia score improved from 14 down to 7.',
    patientLabel: 'Anna V.',
    hospital: 'Guang’anmen TCM Hospital',
    program: 'Integrative TCM Insomnia Recovery',
    savingsBadge: 'PSQI Insomnia 14 → 7',
    rating: 5,
  },
  {
    id: 'sofia',
    quote:
      'Proper endocrinology blood work first, zero rushed prescribing, and Wegovy filled directly at Shanghai Sixth People’s Hospital pharmacy for $280 versus $1,400/month in the US.',
    patientLabel: 'Sofia A.',
    hospital: 'Shanghai Sixth People’s Hospital',
    program: 'Endocrinology & Pharmacy Coordination',
    savingsBadge: '$280 vs $1,400/mo US',
    rating: 5,
  },
  {
    id: 'yuki',
    quote:
      'Day-case Gamma Knife radiosurgery for acoustic neuroma at Beijing Tiantan Hospital with a fluent English-speaking neurosurgeon. My 3-month MRI showed zero tumor growth and fully preserved hearing.',
    patientLabel: 'Yuki T.',
    hospital: 'Beijing Tiantan Hospital',
    program: 'Neurosurgery · Gamma Knife',
    savingsBadge: 'Zero Growth · Hearing Preserved',
    rating: 5,
  },
];
