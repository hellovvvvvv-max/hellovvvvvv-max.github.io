export interface ProcedurePageData {
  slug: string;
  name: string;
  category: string;
  chinaPriceUsd: string;
  chinaPriceCny: string;
  usPriceUsd: string;
  sgAuPriceUsd: string;
  thTrPriceUsd: string;
  typicalStay: string;
  recommendedCities: string[];
  heroImage: string;
  headline: string;
  summary: string;
  highlights: string[];
  steps: { day: string; title: string; detail: string }[];
  relatedGuideHref: string;
  relatedGuideLabel: string;
  faqs: { q: string; a: string }[];
}

export const PROCEDURES: ProcedurePageData[] = [
  {
    slug: 'dental-implants',
    name: 'Single & Multi-Tooth Dental Implants',
    category: 'Implant Dentistry',
    chinaPriceUsd: '$800 – $1,800 / tooth',
    chinaPriceCny: 'CNY 5,800 – 13,000',
    usPriceUsd: '$3,000 – $6,000 / tooth',
    sgAuPriceUsd: '$2,600 – $4,800 / tooth',
    thTrPriceUsd: '$1,400 – $2,600 / tooth',
    typicalStay: '3–5 days (stage 1) + 3–4 days (final crown)',
    recommendedCities: ['Guangzhou', 'Beijing', 'Shanghai', 'Chengdu'],
    heroImage: '/images/veneers/hero-smile.webp',
    headline: 'Dental Implants in China (2026): National VBP Pricing From $800–$1,800 USD',
    summary:
      'Following China’s national Volume-Based Procurement (VBP) healthcare reform, authentic Swiss Straumann, Swedish Nobel Biocare, and Korean titanium implants at top stomatology centers cost 60%–75% less than Western clinics.',
    highlights: [
      '3D CBCT digital bone mapping and guided implant placement at Class 3A stomatology & boutique international clinics.',
      'Original manufacturer serial-tracked Straumann / Nobel Biocare / Osstem titanium & zirconia crowns.',
      'Transparent written USD/CNY proposal within 48 hours after reviewing your panoramic OPG X-ray remotely.',
    ],
    steps: [
      { day: 'Pre-Trip', title: 'Remote X-Ray Assessment', detail: 'Send OPG or CBCT scans via WhatsApp for initial bone-density review and transparent tier quote.' },
      { day: 'Day 1', title: 'In-Person 3D CBCT & Plan Confirmation', detail: 'Bilingual medical escort accompanies you for chairside evaluation with the implantologist.' },
      { day: 'Day 2', title: 'Minimally Invasive Implant Placement', detail: 'Computer-guided titanium fixture placement under local anesthesia with written post-op care.' },
      { day: 'Days 3–5', title: 'Post-Op Check & Flight Clearance', detail: 'Swelling/suture review before flying home; final zirconia crown fitted after osseointegration (3–4 months).' },
    ],
    relatedGuideHref: '/guides/dental-implants-all-on-4-china-cost-guide-2026',
    relatedGuideLabel: 'Read 2026 China Dental Implants & VBP Guide →',
    faqs: [
      {
        q: 'Why are Straumann and Nobel dental implants so much cheaper in China in 2026?',
        a: 'China’s national Volume-Based Procurement (VBP) reform standardized implant hardware and surgical service fees nationwide, slashing hospital supply markups while maintaining authentic imported implant brands.',
      },
      {
        q: 'Can I complete a single dental implant in one trip?',
        a: 'Standard implants require 3–4 months of bone healing between fixture placement and permanent crown attachment, though temporary esthetic teeth are provided for front-zone zones.',
      },
    ],
  },
  {
    slug: 'all-on-4-implants',
    name: 'All-on-4 & Full-Arch Dental Implants',
    category: 'Full-Arch Implantology',
    chinaPriceUsd: '$8,000 – $14,000 / arch',
    chinaPriceCny: 'CNY 58,000 – 100,000',
    usPriceUsd: '$24,000 – $50,000 / arch',
    sgAuPriceUsd: '$18,000 – $32,000 / arch',
    thTrPriceUsd: '$10,500 – $18,000 / arch',
    typicalStay: '7–10 days (immediate fixed provisional)',
    recommendedCities: ['Guangzhou', 'Chengdu', 'Beijing', 'Shanghai'],
    heroImage: '/images/veneers/hero-smile.webp',
    headline: 'All-on-4 Full-Arch Dental Implants in China (2026): $8,000–$14,000 USD Per Arch',
    summary:
      'Restore a full upper or lower arch with four to six digitally angled titanium implants at China’s premier national stomatology centers—saving $15,000–$35,000 USD vs. US or Australian fees.',
    highlights: [
      'Digital surgical stents and immediate-load provisional bridges when primary implant stability permits.',
      'Access to leading prosthodontic teams across Guangzhou, West China Chengdu, Peking University Beijing, and Shanghai 9th.',
      'Dedicated bilingual coordinator and private hotel transfers throughout your 7-to-10-day stay.',
    ],
    steps: [
      { day: 'Pre-Trip', title: 'CBCT & Medical History Review', detail: 'Remote specialist review of sinus/jaw bone volume and blood-sugar/cardiac clearance.' },
      { day: 'Days 1–2', title: 'Digital Facial & Arch Planning', detail: '3D intraoral scanning, occlusion bite mapping, and provisional prosthesis design.' },
      { day: 'Day 3', title: 'All-on-4 Guided Surgery', detail: 'Implant placement with bilingual clinical interpretation and structured pain-management kit.' },
      { day: 'Days 5–9', title: 'Provisional Bridge Delivery & Checks', detail: 'Fitting of fixed temporary arch (when clinically indicated), bite checks, and departure.' },
    ],
    relatedGuideHref: '/guides/dental-implants-all-on-4-china-cost-guide-2026',
    relatedGuideLabel: 'Full All-on-4 Clinical & Cost Breakdown →',
    faqs: [
      {
        q: 'Do I walk out with fixed teeth during my first 7–10 day trip to China?',
        a: 'In suitable bone-density cases, a fixed immediate provisional arch is attached within 48–72 hours of surgery; permanent reinforced zirconia arches are delivered on a brief second visit 4–6 months later.',
      },
    ],
  },
  {
    slug: 'executive-health-checkup',
    name: 'VIP Executive Health Checkup',
    category: 'Preventive Diagnostics',
    chinaPriceUsd: '$1,200 – $4,500',
    chinaPriceCny: 'CNY 8,600 – 32,400',
    usPriceUsd: '$4,000 – $12,000+',
    sgAuPriceUsd: '$2,800 – $8,500',
    thTrPriceUsd: '$1,400 – $5,200',
    typicalStay: '1–3 days (or 6-Day Wellness Tour)',
    recommendedCities: ['Foshan', 'Guangzhou', 'Beijing', 'Shanghai'],
    heroImage: '/images/wellness/hospital-vip.webp',
    headline: 'VIP Executive Health Checkup in Guangzhou & Foshan (2026): Half-Day Green Channel',
    summary:
      'Skip multi-week referral queues. Complete comprehensive blood chemistry, tumor markers, cardiac ultrasound, low-dose CT/MRI, and optional painless GI endoscopy in a single VIP green-channel morning with bilingual physician debriefing.',
    highlights: [
      'Four transparent tiers: Basic ($600–$1,000), Standard ($1,200–$2,000), Full Premium w/ Endoscopy ($2,500–$4,500), Ultra-Premium Longevity ($5,500–$9,000).',
      'Flagship VIP green-channel access at Foshan Fosun Chancheng Hospital, PUMCH Beijing, and Shanghai Ruijin.',
      'Structured English/Chinese reports plus 1-on-1 physician interpretation—not an unexplained PDF.',
    ],
    steps: [
      { day: 'Pre-Trip', title: 'Custom Panel Selection', detail: 'Tailor biomarkers and imaging to your age, sex, and family history within 48 hours.' },
      { day: 'Day 1 AM', title: 'VIP Green-Channel Screening (3–5h)', detail: 'Private pickup, fasting labs, imaging, ultrasound, and warm post-fasting meal.' },
      { day: 'Day 1–2 PM', title: '1-on-1 Bilingual Doctor Debrief', detail: 'Review findings directly with attending physician and bilingual medical interpreter.' },
      { day: 'Optional Days 3–6', title: 'Lingnan TCM & Recovery Extension', detail: 'Upgrade into our 6-day Guangzhou/Foshan/Shunde TCM & 5-star hotel retreat.' },
    ],
    relatedGuideHref: '/guides/guangzhou-vs-singapore-executive-health-checkup-2026',
    relatedGuideLabel: 'Compare Guangzhou vs. Singapore Checkups →',
    faqs: [
      {
        q: 'How long does an executive VIP health checkup in Guangzhou or Foshan take?',
        a: 'Core diagnostic stations finish in a single 3-to-5-hour morning session; adding painless gastroscopy/colonoscopy or whole-body MRI takes 1–2 days total.',
      },
    ],
  },
  {
    slug: 'full-body-mri-screening',
    name: '3.0T Full-Body MRI & Early Cancer Screening',
    category: 'Preventive Imaging',
    chinaPriceUsd: '$900 – $2,200 (MRI) / $1,100 – $1,800 (PET-CT)',
    chinaPriceCny: 'CNY 6,500 – 16,000',
    usPriceUsd: '$2,500 – $9,500',
    sgAuPriceUsd: '$2,800 – $4,800',
    thTrPriceUsd: '$1,500 – $3,200',
    typicalStay: '1–2 days',
    recommendedCities: ['Guangzhou', 'Foshan', 'Beijing', 'Shanghai'],
    heroImage: '/images/wellness/hero-guangzhou.webp',
    headline: 'Radiation-Free 3.0T Full-Body MRI & PET-CT Screening in China (2026)',
    summary:
      'Hospital-grade Siemens/GE 3.0T multi-organ MRI and clinical PET-CT inside China’s Class 3A campuses—paired with on-site subspecialist physician interpretation and portable DICOM files for your doctor at home.',
    highlights: [
      'Zero ionizing radiation on 3.0T brain, spine, liver, pancreas, kidney, and pelvic MRI protocols.',
      'Immediate Class 3A hospital backup if an incidental finding needs subspecialist evaluation.',
      'Full bilingual radiology report + raw DICOM scan files provided before departure.',
    ],
    steps: [
      { day: 'Pre-Trip', title: 'Modality Suitability Check', detail: 'Confirm MRI safety (metal implants/pacemaker screen) and select targeted organs.' },
      { day: 'Day 1', title: '3.0T Imaging Suite Session', detail: 'Bilingual medical escort guides you through VIP radiology check-in and ~45–60 min scan.' },
      { day: 'Day 2', title: 'Radiology Report & DICOM Handover', detail: 'Receive translated summary, doctor debrief, and digital DICOM archive.' },
    ],
    relatedGuideHref: '/guides/full-body-mri-pet-ct-cancer-screening-china-cost-2026',
    relatedGuideLabel: 'Read Full-Body MRI vs. Prenuvo & PET-CT Guide →',
    faqs: [
      {
        q: 'Can I take my MRI DICOM images back to my specialist in the US, UK, or Australia?',
        a: 'Yes. Every patient receives standard DICOM digital imaging files alongside a structured English/Chinese radiology summary.',
      },
    ],
  },
  {
    slug: 'painless-endoscopy',
    name: 'Painless Sedated Gastroscopy & Colonoscopy',
    category: 'Gastroenterology',
    chinaPriceUsd: '$450 – $1,200',
    chinaPriceCny: 'CNY 3,200 – 8,600',
    usPriceUsd: '$3,500 – $8,500+',
    sgAuPriceUsd: '$2,200 – $4,800',
    thTrPriceUsd: '$900 – $2,200',
    typicalStay: '2 days (incl. hotel prep night)',
    recommendedCities: ['Foshan', 'Guangzhou', 'Shenzhen', 'Shanghai'],
    heroImage: '/images/wellness/hospital-vip.webp',
    headline: 'Same-Week Painless Gastroscopy & Colonoscopy in Guangzhou (2026): $450–$1,200 USD',
    summary:
      'Skip 3-to-8-month public queues and $5,000+ US facility fees. Complete both upper gastroscopy and lower colonoscopy under monitored IV sedation using HD Olympus/Fujifilm NBI scopes in one VIP morning.',
    highlights: [
      'Board-certified anesthesiologist-monitored IV sedation so you sleep comfortably through both scopes.',
      'English bowel-prep kit instructions delivered straight to your 5-star hotel room the evening prior.',
      'Immediate photo findings + translated biopsy pathology within 3–5 days if polyps are sampled.',
    ],
    steps: [
      { day: 'Day 1 PM', title: 'Hotel Bowel Prep', detail: 'Follow clear English prep schedule delivered by your coordinator.' },
      { day: 'Day 2 AM', title: '45-Min Monitored Sedated Endoscopy', detail: 'VIP suite check-in, painless combined GI exam, and recovery lounge breakfast.' },
      { day: 'Day 2 PM', title: 'Same-Day Results & Rest', detail: 'Review endoscopic photos with your bilingual escort and rest 24h before flying.' },
    ],
    relatedGuideHref: '/guides/painless-gastroscopy-colonoscopy-guangzhou-cost-2026',
    relatedGuideLabel: 'Read Full Painless Endoscopy Prep & Cost Guide →',
    faqs: [
      {
        q: 'How soon can I fly after sedated gastroscopy and colonoscopy?',
        a: 'We advise at least 24 hours of restful hotel recovery in Guangzhou after IV sedation (or 48–72 hours if larger polyps are removed).',
      },
    ],
  },
  {
    slug: 'smile-pro-lasik-eye-surgery',
    name: 'SMILE Pro & ICL Refractive Eye Surgery',
    category: 'Ophthalmology',
    chinaPriceUsd: '$2,200 – $4,600 (both eyes)',
    chinaPriceCny: 'CNY 15,800 – 33,000',
    usPriceUsd: '$4,500 – $7,500',
    sgAuPriceUsd: '$4,200 – $6,800',
    thTrPriceUsd: '$2,600 – $4,800',
    typicalStay: '3–5 days',
    recommendedCities: ['Guangzhou'],
    heroImage: '/images/wellness/arrival-guangzhou.webp',
    headline: 'SMILE Pro & ICL Eye Surgery at Guangzhou Zhongshan Ophthalmic Hub (2026)',
    summary:
      'Guangzhou is home to China’s #1 nationally ranked ophthalmic institution—Zhongshan Ophthalmic Center—delivering Zeiss VisuMax SMILE Pro laser correction and Swiss EVO ICL lens implants with bilingual coordination.',
    highlights: [
      '20+ point preoperative corneal topography and pupil mapping before confirming surgical candidacy.',
      'Zeiss SMILE Pro (~$2,200–$3,200) and Swiss EVO ICL (~$3,600–$4,600) for high myopia or thin corneas.',
      'Dedicated bilingual medical escort handles specialist registration, drops instructions, and Day-1 follow-up.',
    ],
    steps: [
      { day: 'Pre-Trip', title: 'Contact Lens Pause', detail: 'Stop wearing soft contact lenses 1–2 weeks before your Guangzhou evaluation.' },
      { day: 'Day 1', title: 'Comprehensive 2-Hour Eye Diagnostics', detail: 'Corneal thickness, tear film, and retinal check to verify SMILE Pro vs. ICL suitability.' },
      { day: 'Day 2', title: '15-Minute Laser / ICL Procedure', detail: 'Outpatient painless numbing drops procedure with immediate hotel return.' },
      { day: 'Day 3', title: 'Post-Op Vision Check & Flight Clearance', detail: 'Slit-lamp check and English eye-drop schedule before flying home.' },
    ],
    relatedGuideHref: '/guides/lasik-eye-surgery-guangzhou-zhongshan-ophthalmic-cost-2026',
    relatedGuideLabel: 'Read Zhongshan Ophthalmic SMILE Pro & ICL Guide →',
    faqs: [
      {
        q: 'How many days do I need in Guangzhou for SMILE Pro laser eye surgery?',
        a: 'Plan 3 to 5 days total: Day 1 comprehensive diagnostics, Day 2 procedure, and Day 3–4 post-operative clarity verification.',
      },
    ],
  },
  {
    slug: 'tcm-acupuncture-moxibustion',
    name: 'Authentic Lingnan TCM, Acupuncture & Dragon-Fire Moxibustion',
    category: 'Integrative TCM Wellness',
    chinaPriceUsd: '$350 – $950 (series) / From $2,899 (6D Tour)',
    chinaPriceCny: 'CNY 2,500 – 6,800',
    usPriceUsd: '$1,500 – $4,000+ (non-integrated)',
    sgAuPriceUsd: '$1,200 – $3,000',
    thTrPriceUsd: '$800 – $1,800',
    typicalStay: '3–6 days',
    recommendedCities: ['Guangzhou', 'Foshan', 'Chengdu'],
    heroImage: '/images/wellness/tcm-consult.webp',
    headline: 'Authentic Lingnan TCM, Pulse Diagnosis & Dragon-Fire Moxibustion in Guangzhou',
    summary:
      'Experience genuine hospital-affiliated Traditional Chinese Medicine in its historical Lingnan heartland—integrating fresh Western lab metrics with senior TCM pulse diagnosis, acupuncture, dragon-fire moxibustion, and Cantonese medicinal cuisine.',
    highlights: [
      'Senior licensed TCM physicians review your Western blood & imaging metrics alongside pulse/tongue diagnostics.',
      'Tailored for executive burnout, chronic cold-limb fatigue, digestive imbalance, and perimenopause support.',
      'Female bilingual coordinators available upon request for privacy-first comfort.',
    ],
    steps: [
      { day: 'Day 1', title: 'Western Labs + Constitution Intake', detail: 'Baseline biomarkers establish safe clinical context before herbal or body therapy.' },
      { day: 'Days 2–4', title: 'Targeted Acupuncture & Dragon-Fire Moxibustion', detail: 'Individualized meridian sessions paired with gentle Lingnan herbal cuisine.' },
      { day: 'Day 5', title: 'Dual-Doctor Lifestyle & Home Plan', detail: 'Take home a practical bilingual nutrition, tea, and self-care protocol.' },
    ],
    relatedGuideHref: '/guides/tcm-wellness-retreat-guangdong-guide',
    relatedGuideLabel: 'Read Complete Guangdong Lingnan TCM Guide →',
    faqs: [
      {
        q: 'Is Lingnan TCM safe if I take Western prescription medications?',
        a: 'Yes—licensed hospital TCM physicians review your full Western medication list before prescribing any herbal formulation to prevent drug-herb interactions.',
      },
    ],
  },
  {
    slug: 'sleep-insomnia-recovery',
    name: 'Chronic Insomnia (CBT-I + TCM) Recovery Program',
    category: 'Sleep & Nervous System',
    chinaPriceUsd: '$1,200 – $2,900',
    chinaPriceCny: 'CNY 8,600 – 20,800',
    usPriceUsd: '$4,500 – $10,000+',
    sgAuPriceUsd: '$3,200 – $6,800',
    thTrPriceUsd: '$2,000 – $4,200',
    typicalStay: '5–7 days',
    recommendedCities: ['Guangzhou', 'Foshan', 'Shanghai'],
    heroImage: '/images/wellness/medicinal-cuisine.webp',
    headline: 'Chronic Insomnia & Executive Burnout Recovery in Guangzhou (CBT-I + TCM, 2026)',
    summary:
      'Break multi-year reliance on sleeping pills through a structured medical approach combining sleep-apnea & thyroid screening, evidence-based CBT-I coaching, and calming Lingnan acupuncture/auricular therapy.',
    highlights: [
      'Rules out hidden physical sleep disruptors first (sleep apnea screening, ferritin, thyroid, cortisol rhythm).',
      'Pairs international gold-standard CBT-I behavioral reset with gentle evening meridian relaxation.',
      'Peaceful riverfront accommodation at Four Points by Sheraton Guangzhou Bai’E Tan.',
    ],
    steps: [
      { day: 'Day 1', title: 'Root-Cause Lab & Sleep Assessment', detail: 'Screen thyroid, iron, metabolic markers, and sleep-apnea risk factors.' },
      { day: 'Days 2–5', title: 'Daily CBT-I + Calming TCM Sessions', detail: 'Circadian retraining, acupuncture/auricular therapy, and caffeine-free herbal infusions.' },
      { day: 'Day 6+', title: '90-Day Remote Sleep Check-Ins', detail: 'Structured post-trip coordinator follow-up to sustain healthy sleep architecture at home.' },
    ],
    relatedGuideHref: '/guides/sleep-insomnia-cbti-tcm-retreat-china-guide',
    relatedGuideLabel: 'Read Full CBT-I & TCM Sleep Recovery Guide →',
    faqs: [
      {
        q: 'Does this program force me to abruptly quit prescription sleep medications?',
        a: 'No. Any medication tapering is discussed carefully with a licensed physician—abrupt withdrawal is avoided in favor of safe, gradual circadian rebuilding.',
      },
    ],
  },
  {
    slug: 'knee-orthopedic-rehab',
    name: 'Knee Osteoarthritis, PRP & Sports Orthopedic Rehab',
    category: 'Orthopedics & Sports Medicine',
    chinaPriceUsd: '$900 – $3,200',
    chinaPriceCny: 'CNY 6,500 – 23,000',
    usPriceUsd: '$3,500 – $11,000',
    sgAuPriceUsd: '$2,800 – $7,500',
    thTrPriceUsd: '$1,500 – $4,500',
    typicalStay: '4–7 days',
    recommendedCities: ['Guangzhou', 'Beijing', 'Shanghai'],
    heroImage: '/images/wellness/lingnan-garden.webp',
    headline: 'Knee Arthritis, Ultrasound-Guided PRP & Sports Rehab in China (2026)',
    summary:
      'High-resolution 3.0T musculoskeletal MRI, orthopedic specialist review, ultrasound-guided PRP/hyaluronic acid protocols, and structured physical rehabilitation inside China’s premier sports-medicine centers.',
    highlights: [
      'Same-week 3.0T knee/shoulder MRI + Class 3A orthopedic surgeon evaluation—zero multi-month waits.',
      'Transparent honest triage between conservative rehab, PRP/orthobiologics, and surgical indications.',
      'Accessible private MPV transport and bilingual physiotherapy translation.',
    ],
    steps: [
      { day: 'Pre-Trip', title: 'Remote MRI / X-Ray Review', detail: 'Share recent knee/joint scans to confirm Kellgren-Lawrence arthritis grade before flying.' },
      { day: 'Day 1', title: '3.0T MSK MRI & Surgeon Consult', detail: 'Clarify cartilage/meniscus status with a senior orthopedic specialist.' },
      { day: 'Days 2–6', title: 'Targeted Rehab / Guided Therapy', detail: 'Evidence-based physiotherapy, ultrasound-guided injections where indicated, and home exercise blueprint.' },
    ],
    relatedGuideHref: '/guides/knee-arthritis-bmac-orthopedic-rehab-china-guide',
    relatedGuideLabel: 'Read Knee Arthritis & BMAC Orthopedic Guide →',
    faqs: [
      {
        q: 'Can PRP or orthobiologics regrow bone-on-bone Stage 4 knee arthritis?',
        a: 'No—honest orthopedic specialists will tell you clearly that PRP works best for mild-to-moderate (Grade 1–3) osteoarthritis and tendon injuries, whereas severe Stage 4 joint collapse requires surgical evaluation.',
      },
    ],
  },
  {
    slug: 'long-covid-recovery',
    name: 'Long COVID & Post-Viral Chronic Fatigue Care',
    category: 'Complex Post-Viral Care',
    chinaPriceUsd: '$1,400 – $2,800 (workup)',
    chinaPriceCny: 'CNY 10,000 – 20,000',
    usPriceUsd: '$6,000 – $15,000+',
    sgAuPriceUsd: '$4,000 – $9,000',
    thTrPriceUsd: '$2,200 – $4,500',
    typicalStay: '3–7 days (or 4-week rehab)',
    recommendedCities: ['Guangzhou', 'Beijing', 'Shanghai'],
    heroImage: '/images/wellness/farewell-lounge.webp',
    headline: 'Honest Long COVID & Post-Viral Fatigue Workup in China (2026): No Miracle Claims',
    summary:
      'Frustrated by fragmented specialists who dismiss persistent fatigue, POTS, or brain fog? Access rapid multi-system Class 3A diagnostics ($1,400–$2,800), cardiac/autonomic testing, and paced cardiopulmonary + TCM rehabilitation.',
    highlights: [
      'Honest expectations: zero miracle-cure claims—structured multi-organ diagnostic exclusion plus paced rehab.',
      'Dedicated POTS / cardiac workup ($650–$1,800) and optional 4-week pulmonary rehab ($1,200–$2,500).',
      'Low-friction, wheelchair-friendly private airport and clinic transfers to prevent post-exertional crashes.',
    ],
    steps: [
      { day: 'Pre-Trip', title: 'Pacing & Records Review', detail: 'Compile prior labs so you avoid repeating unnecessary exhausting tests.' },
      { day: 'Days 1–3', title: 'Multi-System Diagnostic Consolidation', detail: 'Pulmonary, cardiac/POTS, inflammatory, and micronutrient evaluation in calm VIP lanes.' },
      { day: 'Days 4+', title: 'Paced Cardiopulmonary & TCM Plan', detail: 'Receive an itemized bilingual recovery blueprint designed around PEM safety limits.' },
    ],
    relatedGuideHref: '/guides/long-covid-chronic-fatigue-treatment-china-guide',
    relatedGuideLabel: 'Read Honest Long COVID Care Guide →',
    faqs: [
      {
        q: 'How do you protect Long COVID patients with post-exertional malaise (PEM) during hospital visits?',
        a: 'We minimize walking and waiting by using VIP green channels, door-to-door private MPV transport, wheelchair assistance where helpful, and spreading appointments across calm morning slots.',
      },
    ],
  },
];
