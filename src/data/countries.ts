export interface CountryLandingData {
  slug: string;
  name: string;
  flag: string;
  currency: string;
  flightInfo: string;
  visaSummary: string;
  veneerLocalRange: string;
  checkupLocalRange: string;
  estimatedSavings: string;
  languagesNote: string;
  headline: string;
  subheadline: string;
  whyGuangzhou: string[];
  paymentAndLogistics: string[];
  faqs: { q: string; a: string }[];
}

export const COUNTRIES: CountryLandingData[] = [
  {
    slug: 'singapore',
    name: 'Singapore',
    flag: '🇸🇬',
    currency: 'SGD',
    flightInfo: '~3h 55m direct flight (SIN → Guangzhou CAN, multiple daily flights)',
    visaSummary: '30-Day Mutual Visa-Free Entry for Singapore passport holders (verify latest entry validity before flying).',
    veneerLocalRange: 'SGD 19,000 – 32,000 (16 veneers)',
    checkupLocalRange: 'SGD 3,500 – 6,500 (comprehensive executive + specialist imaging)',
    estimatedSavings: 'Save 65%–75% even after flights & 5-star hotel',
    languagesNote: 'English, Mandarin & Cantonese care teams — zero communication friction.',
    headline: 'Medical Wellness & 0.2mm Porcelain Veneers in Guangzhou — Built for Singaporeans',
    subheadline:
      'Less than 4 hours direct from Changi with 30-day visa-free access. Pair transparent 0.2mm porcelain veneers or VIP Foshan Fosun Chancheng health screening with five-star Pearl River hospitality.',
    whyGuangzhou: [
      'Direct 4-hour flights from Changi (SIN) into Guangzhou Baiyun (CAN) make 4-to-6-day wellness or veneer trips effortless.',
      '16-piece 0.2mm porcelain veneers start around ~$1,520 USD (~SGD 2,050), compared to SGD 19,000+ in private Singapore clinics.',
      'Zero language friction: bilingual English/Mandarin/Cantonese coordinators plus bilingual physician checkup reports.',
    ],
    paymentAndLogistics: [
      'Link Singapore Visa/Mastercard directly inside Alipay and WeChat Pay before departure for seamless local spending.',
      'Private VIP chauffeur pickup at Guangzhou Baiyun Airport (CAN) with nameboard greeting.',
      'All hotel and clinical coordination confirmed in writing 48 hours after initial consultation.',
    ],
    faqs: [
      {
        q: 'Can Singapore citizens visit Guangzhou visa-free for a 6-day checkup or veneer trip?',
        a: 'Yes. Under the Singapore–China mutual 30-day visa-free arrangement, ordinary passport holders can enter for tourism and personal visits up to 30 days. Always verify your passport has at least 6 months validity.',
      },
      {
        q: 'How many days do I need to stay in Guangzhou for 0.2mm porcelain veneers?',
        a: 'Most international clients start with a free remote smile-photo consultation before flying, then stay 4 to 6 days in Guangzhou for digital scanning, smile preview, trial fit, and final bonding.',
      },
    ],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    flag: '🇲🇾',
    currency: 'MYR',
    flightInfo: '~4h 05m direct flight (KUL → Guangzhou CAN)',
    visaSummary: 'Visa-Free Entry (up to 30 days under current bilateral policy; confirm latest dates before travel).',
    veneerLocalRange: 'MYR 32,000 – 58,000 (16 premium porcelain veneers)',
    checkupLocalRange: 'MYR 8,500 – 16,000 (executive screening + integrative care)',
    estimatedSavings: 'Save 55%–70% with upgraded ceramic artistry & TCM pairing',
    languagesNote: 'English, Mandarin, Cantonese & Bahasa-friendly remote coordination.',
    headline: 'From Malaysia to Guangzhou: 0.2mm Porcelain Veneers & Executive TCM Checkups',
    subheadline:
      'Direct flights from Kuala Lumpur to Guangzhou with seamless WhatsApp pre-assessment. Transparent USD/CNY pricing, VIP hospital channels, and curated Lingnan wellness travel.',
    whyGuangzhou: [
      'Direct daily flights from KUL to Guangzhou (CAN) with convenient weekend-bridging itineraries.',
      'Access master ceramic labs for ultra-thin 0.2mm veneers with live trial fitting before bonding.',
      'Authentic Lingnan TCM heritage, Cantonese wellness cuisine, and Foshan Fosun Chancheng VIP screening in one private trip.',
    ],
    paymentAndLogistics: [
      'Touch ’n Go eWallet / Alipay+ and Malaysian Visa/Mastercard work smoothly across major Guangzhou venues.',
      'Dedicated private vehicle throughout Guangzhou, Foshan, and Shunde.',
      'Transparent written quote in USD & CNY before you book airfare.',
    ],
    faqs: [
      {
        q: 'Can I send photos on WhatsApp from Malaysia for a free smile estimate first?',
        a: 'Yes. Send clear front and side smile photos via WhatsApp or our intake form and our dental team returns an initial feasibility overview and transparent tier estimate within 48 hours.',
      },
      {
        q: 'Are dietary preferences (halal-conscious or non-spicy) accommodated?',
        a: 'Yes. Our Guangzhou wellness itineraries are privately customized — spicy levels, allergens, and dietary preferences are recorded in advance with your concierge.',
      },
    ],
  },
  {
    slug: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    flightInfo: '~9h 30m direct overnight flights (SYD / MEL / BNE → Guangzhou CAN via China Southern)',
    visaSummary: '30-Day Visa-Free Entry for Australian ordinary passport holders (confirm active policy window before departure).',
    veneerLocalRange: 'AUD 24,000 – 42,000 (16 porcelain veneers)',
    checkupLocalRange: 'AUD 4,500 – 9,000+ (with multi-week specialist waits)',
    estimatedSavings: 'Save AUD 18,000–30,000+ on full-arch veneers & diagnostics',
    languagesNote: 'Fluent English medical interpreters & bilingual official lab reports.',
    headline: 'Medical Travel & Porcelain Veneers in Guangzhou for Australian Patients',
    subheadline:
      'One direct overnight flight from Sydney, Melbourne, or Brisbane into Guangzhou. Skip long specialist queues and save up to 75% on 0.2mm porcelain veneers and executive health screening.',
    whyGuangzhou: [
      'Guangzhou Baiyun (CAN) is China Southern’s flagship hub with direct overnight flights from Sydney, Melbourne, and Brisbane.',
      'Australian dental veneer costs routinely exceed AUD 1,500–2,500 per tooth; 16-piece 0.2mm porcelain packages in Guangzhou start around ~$1,520 USD (~AUD 2,350).',
      'Complete comprehensive Western diagnostics plus authentic TCM recovery in 6 well-paced days with bilingual reports ready to share with your Australian GP.',
    ],
    paymentAndLogistics: [
      'Australian Visa/Mastercard link cleanly to Alipay and WeChat Pay; major Guangzhou hotels accept international cards directly.',
      'Private airport meet-and-greet so you step straight from an overnight flight into your riverfront hotel.',
      '90-day post-visit coordinator check-ins once you are back home in Australia.',
    ],
    faqs: [
      {
        q: 'Will my health checkup report be understandable for my GP in Australia?',
        a: 'Yes. Partner VIP health checkups provide structured bilingual (English/Chinese) laboratory metrics and imaging summaries, plus a 1-on-1 physician debrief before departure.',
      },
      {
        q: 'Is Guangzhou safe and comfortable for solo or senior Australian travelers?',
        a: 'Yes. From airport pickup through every clinic visit and Lingnan sightseeing stop, you have a private chauffeur and bilingual coordinator accompanying you.',
      },
    ],
  },
  {
    slug: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    flightInfo: 'Direct or 1-stop Pacific routes into Guangzhou (CAN) or Hong Kong (HKG) + 48-min high-speed rail',
    visaSummary: '240-Hour (10-Day) Visa-Free Transit via CAN/HKG onward to a third country/region, or standard Chinese L/M visa.',
    veneerLocalRange: '$24,000 – $40,000 USD (16 porcelain veneers)',
    checkupLocalRange: '$5,500 – $12,000 USD (executive multi-organ screening)',
    estimatedSavings: 'Save $18,000–$32,000+ USD on veneers & executive diagnostics',
    languagesNote: 'Dedicated English medical interpreters & HIPAA/GDPR-conscious confidentiality.',
    headline: 'Executive Checkups & 0.2mm Porcelain Veneers in Guangzhou for US Patients',
    subheadline:
      'Combine 240-hour (10-day) visa-free transit or a China trip with Class A tertiary precision diagnostics and $1,520–$5,100 ultra-thin porcelain veneers — with full English concierge support.',
    whyGuangzhou: [
      'A 16-tooth porcelain veneer smile in major US cities averages $24,000–$40,000; transparent Guangzhou tiers range from ~$1,520 to ~$5,100 USD.',
      '240-hour (10-day) visa-free transit allows eligible US travelers routing via Guangzhou (e.g., US → Guangzhou → Hong Kong/Tokyo/Singapore) to complete a full 6-day wellness or veneer trip without a traditional visa.',
      'Fast-track morning executive checkup with same-week bilingual physician interpretation — zero insurance pre-authorization delays.',
    ],
    paymentAndLogistics: [
      'Easily reachable via Guangzhou Baiyun Airport (CAN) or Hong Kong Airport (HKG) plus a 48-minute high-speed train.',
      'US Visa/Mastercard work via Alipay/WeChat Pay and international hotel terminals.',
      'Itemized USD/CNY written proposals delivered within 48 hours before any travel commitment.',
    ],
    faqs: [
      {
        q: 'Can I use China’s 240-hour visa-free transit for a 6-day Guangzhou medical wellness trip?',
        a: 'Yes, if your itinerary is an onward transit to a third country or region (including Hong Kong, Macau, or Taiwan) with confirmed onward tickets within 240 hours (10 days) through an eligible port like Guangzhou Baiyun (CAN). Use our Visa Checker tool to verify.',
      },
      {
        q: 'Do you help with Hong Kong to Guangzhou transfers?',
        a: 'Yes. Many US travelers fly into HKG and transfer smoothly to Guangzhou by private cross-border car or 48-minute high-speed rail, which our concierge coordinates door-to-door.',
      },
    ],
  },
  {
    slug: 'russia',
    name: 'Russia & CIS',
    flag: '🇷🇺',
    currency: 'USD / RUB',
    flightInfo: 'Direct flights from Moscow (SVO) to Guangzhou Baiyun (CAN) ~9h 30m',
    visaSummary: 'Standard tourist/medical visa or eligible visa-free group/transit pathways — verified during pre-trip consultation.',
    veneerLocalRange: 'High demand for authentic TCM + Western precision screening',
    checkupLocalRange: 'Integrated Western diagnostics + Lingnan TCM master care',
    estimatedSavings: 'All-in-one private bilingual VIP wellness & cultural program',
    languagesNote: 'Dedicated Russian-English bilingual companions & professional medical translation available.',
    headline: 'Guangzhou VIP Health Checkup & Authentic TCM Wellness for Russia & CIS Guests',
    subheadline:
      'Direct Moscow–Guangzhou flights into our signature 6-Day Private Wellness Journey: Foshan Fosun Chancheng VIP screening, senior TCM pulse therapy, Four Points by Sheraton Bai’E Tan, and Russian-English bilingual escort.',
    whyGuangzhou: [
      'Direct flights from Moscow to Guangzhou Baiyun International Airport (CAN) with private VIP airport meet-and-greet.',
      'Dedicated Russian & English bilingual medical interpretation throughout Western diagnostics, TCM pulse consultations, and 1-on-1 report debriefs.',
      '5 nights at Four Points by Sheraton Guangzhou, Bai’E Tan overlooking the Pearl River, paired with Foshan Ancestral Temple Lion Dance and Shunde Qinghui Garden.',
    ],
    paymentAndLogistics: [
      'Advance payment guidance tailored for Russia & CIS travelers (UnionPay, international cards where supported, Alipay TourCard/cash coordination).',
      'Private chauffeur vehicle dedicated solely to your family or party throughout all 6 days.',
      'Full itemized itinerary & invitation/booking confirmation documents prepared within 48 hours.',
    ],
    faqs: [
      {
        q: 'Is Russian-speaking medical translation included in the 6-day Guangzhou wellness trip?',
        a: 'Yes. For our Russia & CIS private wellness departures, we arrange dedicated Russian/English bilingual accompaniment and professional hospital medical interpretation.',
      },
      {
        q: 'What is included vs optional in the 6-day Guangzhou wellness package?',
        a: 'VIP private transfers, 5 nights at Four Points by Sheraton Bai’E Tan with daily breakfast, bilingual medical escort, TCM consultation, attraction tickets, medicinal banquet, and concierge support are included; international flights, visa fees, and your chosen hospital screening package tier are itemized transparently.',
      },
    ],
  },
];
