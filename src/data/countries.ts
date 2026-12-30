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
  {
    slug: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    flightInfo: 'Direct flights London Heathrow (LHR) → Guangzhou (CAN) ~12h 15m, or via Hong Kong + 47-min HSR',
    visaSummary: '240-Hour (10-Day) Visa-Free Transit via CAN/HKG onward to a third country/region, or standard China L visa.',
    veneerLocalRange: '£12,800 – £24,000 GBP (16 private Harley Street / UK porcelain veneers)',
    checkupLocalRange: '£2,500 – £6,000 GBP (private screening; NHS waits often 8–20+ weeks)',
    estimatedSavings: 'Save £10,000–£18,000+ GBP vs private UK clinics while skipping NHS queues',
    languagesNote: 'Fluent English medical interpreters & structured bilingual reports for UK GPs.',
    headline: 'Skip NHS Waits & Private UK Veneer Prices: Guangzhou Medical Wellness for UK Patients',
    subheadline:
      'Direct London–Guangzhou flights with 240-hour (10-day) visa-free transit eligibility. Half-day VIP hospital screening, 0.2mm porcelain veneers from ~$1,520 USD, and full English coordination.',
    whyGuangzhou: [
      'Private UK cosmetic dentistry typically charges £850–£1,500 per veneer; 16-piece 0.2mm porcelain packages in Guangzhou range from ~$1,520 to ~$5,100 USD (~£1,200–£4,000).',
      'Bypass multi-month NHS diagnostic waitlists with a single-morning VIP screening at Foshan Fosun Chancheng Hospital or top Greater Bay Area centers.',
      '240-hour visa-free transit allows UK passport holders routing London → Guangzhou → Hong Kong (or Singapore) to finish a complete 6-day care trip without a consular visa.',
    ],
    paymentAndLogistics: [
      'UK Monzo, Revolut, Wise, and major Visa/Mastercard debit/credit cards link smoothly to Alipay and WeChat Pay.',
      'Direct China Southern LHR–CAN flights or effortless Hong Kong Airport arrival plus 47-minute high-speed rail.',
      'Written USD & CNY breakdown within 48 hours before booking flights.',
    ],
    faqs: [
      {
        q: 'Can British citizens use China’s 240-hour visa-free transit for dental veneers or a checkup?',
        a: 'Yes, provided you enter via an eligible port such as Guangzhou Baiyun (CAN) and hold a confirmed onward ticket within 240 hours (10 days) to a third country or region—including Hong Kong or Macau.',
      },
      {
        q: 'Are Guangzhou diagnostic reports accepted by UK private doctors or GPs?',
        a: 'Partner VIP clinics provide standardized bilingual English/Chinese blood chemistry metrics, DICOM imaging files, and physician summaries that UK GPs can review directly.',
      },
    ],
  },
  {
    slug: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    currency: 'CAD',
    flightInfo: 'Direct / 1-stop Pacific flights Vancouver (YVR) or Toronto (YYZ) → Guangzhou (CAN) or HKG',
    visaSummary: '240-Hour (10-Day) Visa-Free Transit via CAN onward to a third country/region (incl. Hong Kong/Macau), or 10-year China visa.',
    veneerLocalRange: 'CAD 24,000 – 42,000 (16 porcelain veneers in Toronto/Vancouver)',
    checkupLocalRange: 'CAD 4,500 – 9,500 (private executive screening; public MRI/GI waits 3–8 months)',
    estimatedSavings: 'Save CAD 18,000–32,000+ on veneers, implants & zero-wait MRI/endoscopy',
    languagesNote: 'Fluent English, Mandarin & Cantonese coordinators tailored for Canadian guests.',
    headline: 'Zero-Wait MRI, Executive Checkups & 0.2mm Veneers in Guangzhou for Canadians',
    subheadline:
      'Skip months-long provincial diagnostic waitlists and CAD $25,000+ dental bills. Complete comprehensive imaging, painless GI screening, or 16-tooth 0.2mm porcelain veneers in one 6-day Greater Bay Area trip.',
    whyGuangzhou: [
      'Complete painless gastroscopy/colonoscopy, cardiac CT, and full-body MRI within 1–2 days instead of waiting 4–9 months in provincial queues.',
      'Full 16-piece 0.2mm porcelain veneers start around ~$1,520 USD (~CAD 2,100), saving 75%–85% compared to Vancouver or Toronto clinics.',
      'Direct connections from YVR/YYZ via Guangzhou (CAN) or Hong Kong with 47-minute high-speed rail door-to-door pickup.',
    ],
    paymentAndLogistics: [
      'Canadian Visa/Mastercard link cleanly to Alipay and WeChat Pay for zero-cash local transactions.',
      'Private airport meet-and-greet at Guangzhou (CAN) or cross-border MPV from Hong Kong.',
      '90-day post-visit remote coordinator follow-up once back in Canada.',
    ],
    faqs: [
      {
        q: 'Can Canadians use the 240-hour visa-free transit rule for a 6-day Guangzhou medical trip?',
        a: 'Yes. Canadian passport holders entering Guangzhou Baiyun Airport (CAN) with a confirmed onward ticket within 240 hours (10 days) to a third country/region such as Hong Kong, Macau, Japan, or Singapore qualify for visa-free transit.',
      },
      {
        q: 'Do you support Cantonese and Mandarin as well as English for Canadian families?',
        a: 'Yes. Our Guangzhou and Foshan medical escorts are fluent in English, Mandarin, and Cantonese, making visits effortless for multi-generational Canadian families.',
      },
    ],
  },
  {
    slug: 'new-zealand',
    name: 'New Zealand',
    flag: '🇳🇿',
    currency: 'NZD',
    flightInfo: '~11h direct flights Auckland (AKL) → Guangzhou Baiyun (CAN) via China Southern',
    visaSummary: '30-Day Visa-Free Entry for New Zealand ordinary passport holders (confirm active policy window before flying).',
    veneerLocalRange: 'NZD 25,000 – 44,000 (16 porcelain veneers in Auckland/Wellington)',
    checkupLocalRange: 'NZD 4,800 – 9,500 (comprehensive private screening + specialist consults)',
    estimatedSavings: 'Save NZD 20,000–35,000+ with direct Auckland–Guangzhou overnight flights',
    languagesNote: 'Dedicated English medical coordinators & bilingual official diagnostic reports.',
    headline: 'Direct From Auckland to Guangzhou: 30-Day Visa-Free Medical & Dental Care',
    subheadline:
      'One direct overnight flight from Auckland (AKL) straight into Guangzhou (CAN) with 30-day visa-free entry. Transparent 0.2mm porcelain veneers, Class 3A checkups, and Lingnan TCM wellness.',
    whyGuangzhou: [
      'Direct AKL → CAN flights eliminate layovers so you arrive rested with private airport pickup straight to Four Points by Sheraton Bai’E Tan.',
      '30-day visa-free access gives generous time for dental veneers (4–6 days), implants, or our 6-day executive checkup + TCM journey.',
      'Clear USD/CNY quotes issued within 48 hours—zero surprise private-hospital billing.',
    ],
    paymentAndLogistics: [
      'NZ Visa/Mastercard and Wise cards work seamlessly via Alipay and WeChat Pay.',
      'Bilingual medical escort accompanies you inside every consultation and pharmacy counter.',
      'Digital DICOM scans and English lab summaries prepared for your New Zealand GP.',
    ],
    faqs: [
      {
        q: 'Do New Zealanders need a visa to travel to Guangzhou for dental veneers or a health checkup?',
        a: 'New Zealand ordinary passport holders are eligible for China’s unilateral 30-day visa-free entry policy (always verify active dates and 6-month passport validity before departure).',
      },
    ],
  },
  {
    slug: 'uae',
    name: 'UAE & Middle East',
    flag: '🇦🇪',
    currency: 'AED / USD',
    flightInfo: '~7h 45m direct flights Dubai (DXB) / Abu Dhabi (AUH) / Doha (DOH) → Guangzhou (CAN)',
    visaSummary: '30-Day Visa-Free Entry for UAE & Qatar citizens; fast e-visa / 240h transit for eligible GCC residents.',
    veneerLocalRange: 'AED 48,000 – 95,000 (16 ultra-thin porcelain veneers in Dubai/Abu Dhabi)',
    checkupLocalRange: 'AED 14,000 – 32,000 (VIP executive screening + whole-body imaging)',
    estimatedSavings: 'Save 60%–75% vs Dubai private medical hubs with 5-star riverfront hospitality',
    languagesNote: 'Fluent English coordinators; Arabic-speaking medical escort available by advance request.',
    headline: 'From Dubai, Abu Dhabi & GCC to Guangzhou: VIP Diagnostics & 0.2mm Veneers',
    subheadline:
      'Direct flights from Dubai (DXB) into Guangzhou (CAN) with 30-day visa-free entry for UAE citizens. Pair Canton Fair business trips or private family travel with Class 3A VIP screening and 0.2mm porcelain veneers.',
    whyGuangzhou: [
      'Guangzhou is the premier trade and hospitality gateway for GCC visitors, with direct Emirates and China Southern flights from DXB.',
      'Halal-friendly dining options (Guangzhou has one of China’s oldest and richest halal culinary communities) and private VIP chauffeur service throughout your stay.',
      '16-piece 0.2mm porcelain veneers ($1,520–$5,100 USD) and full VIP screenings with painless endoscopy ($2,500–$4,500 USD) at a fraction of Dubai private clinic fees.',
    ],
    paymentAndLogistics: [
      'International Visa/Mastercard, Apple Pay via Alipay/WeChat Pay, and transparent bank/card payment guidance.',
      'Female coordinator and privacy-first consultation arrangements available upon request.',
      'Dedicated Arabic landing page available at /ar for GCC families.',
    ],
    faqs: [
      {
        q: 'Can you arrange Halal-conscious meals and female coordinators for UAE / GCC families?',
        a: 'Yes. Guangzhou offers abundant authentic Halal restaurants near Bai’E Tan and Yuexiu, and our private itineraries customize all meals, hotel preferences, and female coordinator accompaniment in advance.',
      },
      {
        q: 'Can I combine a Canton Fair business trip from Dubai with a 1-day VIP health checkup?',
        a: 'Yes. We schedule half-day VIP green-channel screenings around your Pazhou exhibition calendar with private hotel pickup and bilingual physician debriefing.',
      },
    ],
  },
  {
    slug: 'germany',
    name: 'Germany & Europe',
    flag: '🇩🇪',
    currency: 'EUR',
    flightInfo: 'Direct flights Frankfurt (FRA) / Amsterdam (AMS) / Paris (CDG) → Guangzhou (CAN) ~11h 30m',
    visaSummary: '30-Day Visa-Free Entry for German, French, Italian, Spanish, Dutch & Swiss ordinary passports.',
    veneerLocalRange: '€16,000 – €30,000 EUR (16 porcelain veneers in Germany/Switzerland)',
    checkupLocalRange: '€3,500 – €7,500 EUR (executive private screening + whole-body MRI)',
    estimatedSavings: 'Save €12,000–€24,000+ with 30-day visa-free entry across Western Europe',
    languagesNote: 'Fluent English medical interpreters & international lab units (SI/conventional).',
    headline: '30-Day Visa-Free Medical & Dental Travel From Germany & Europe to Guangzhou',
    subheadline:
      'Direct flights from Frankfurt, Paris, or Amsterdam into Guangzhou with zero visa paperwork for 30 days. Precision Class 3A diagnostics, 0.2mm porcelain veneers, and evidence-informed TCM recovery.',
    whyGuangzhou: [
      'Out-of-pocket porcelain veneers and dental implants in Germany and Switzerland routinely exceed €16,000–€30,000; Guangzhou 16-piece 0.2mm tiers run ~€1,400–€4,700.',
      '30-day unilateral visa-free policy lets European travelers visit spontaneously for dental care, preventive MRI/CT screening, or Canton Fair business.',
      'Direct hospital billing with official itemized receipts (Fapiao) and English medical summaries.',
    ],
    paymentAndLogistics: [
      'European Visa/Mastercard link cleanly to Alipay and WeChat Pay before you board.',
      'Private VIP airport pickup at Guangzhou Baiyun (CAN) straight to your riverfront 5-star hotel.',
      'Transparent written itinerary and USD/CNY pricing within 48 hours.',
    ],
    faqs: [
      {
        q: 'Do German, French, Dutch, or Swiss citizens need a visa for a 6-day Guangzhou wellness trip?',
        a: 'No. Ordinary passport holders from Germany, France, Italy, Spain, the Netherlands, Switzerland, and several other European nations currently enjoy 30-day visa-free entry to China.',
      },
    ],
  },
  {
    slug: 'indonesia',
    name: 'Indonesia',
    flag: '🇮🇩',
    currency: 'IDR / USD',
    flightInfo: '~4h 50m direct flights Jakarta (CGK) / Bali (DPS) → Guangzhou (CAN)',
    visaSummary: '240-Hour (10-Day) Visa-Free Transit (incl. routing via Hong Kong/Singapore) or standard tourist visa.',
    veneerLocalRange: 'IDR 120M – 260M (16 premium veneers or Singapore medical checkup trips)',
    checkupLocalRange: 'IDR 45M – 95M (comparable Singapore private hospital screenings)',
    estimatedSavings: 'Save 40%–65% vs Singapore medical trips with Class 3A tertiary depth',
    languagesNote: 'English, Mandarin & Cantonese coordinators; Bahasa Indonesia landing page at /id.',
    headline: 'Jakarta & Surabaya to Guangzhou: Smarter Alternative to Singapore Checkups & Veneers',
    subheadline:
      'Direct 5-hour flights from Jakarta (CGK) to Guangzhou (CAN). Many Indonesian families who previously flew to Singapore or Penang now choose Guangzhou for faster VIP screening, 0.2mm veneers, and TCM care.',
    whyGuangzhou: [
      'Comprehensive VIP executive checkups ($1,200–$4,500 USD) cost 45%–60% less than comparable private Singapore packages while offering Class 3A hospital depth.',
      '16-piece 0.2mm porcelain veneers start around ~$1,520 USD with live mirror trial-fit before final bonding.',
      'Halal-conscious or Cantonese family dining customized for Indonesian travelers, plus dedicated airport-to-hospital chauffeur.',
    ],
    paymentAndLogistics: [
      'Indonesian Visa/Mastercard link to Alipay/WeChat Pay; transparent pre-trip payment briefing.',
      'Combine Guangzhou VIP checkup with Hong Kong or Macau on the same 240-hour visa-free transit routing.',
      'Indonesian-language overview available at /id with direct WhatsApp consultation.',
    ],
    faqs: [
      {
        q: 'Why are Indonesian families comparing Guangzhou against Singapore for annual health checkups?',
        a: 'Guangzhou offers direct flights from Jakarta, half-day VIP green-channel screening with painless endoscopy and CT/MRI, bilingual reports, and typical savings of 45%–60% compared to private Singapore executive checkup tiers.',
      },
    ],
  },
  {
    slug: 'philippines',
    name: 'Philippines',
    flag: '🇵🇭',
    currency: 'PHP / USD',
    flightInfo: '~2h 30m direct flights Manila (MNL) → Guangzhou Baiyun (CAN)',
    visaSummary: 'Standard Chinese tourist/medical visa (L/M) — full booking invitation support provided within 48h.',
    veneerLocalRange: 'PHP 420,000 – 900,000 (16 ultra-thin porcelain veneers in Manila/BGC)',
    checkupLocalRange: 'PHP 120,000 – 280,000 (executive imaging + painless endoscopy)',
    estimatedSavings: 'Just 2.5 hours from Manila with Class 3A screening & master ceramic labs',
    languagesNote: 'Fluent English medical interpreters & bilingual physician report debriefing.',
    headline: '2.5 Hours From Manila to Guangzhou: 0.2mm Porcelain Veneers & VIP Checkups',
    subheadline:
      'One of the shortest international flights into China’s Greater Bay Area. Access Guangzhou’s top esthetic ceramic labs, Zhongshan Ophthalmic Center, and Foshan Fosun Chancheng VIP checkups with full English escort.',
    whyGuangzhou: [
      'Just 2.5 hours direct from Manila (MNL) into Guangzhou (CAN)—easy long-weekend or 5-day medical itinerary.',
      'Transparent 16-piece 0.2mm porcelain veneer tiers ($1,520–$5,100 USD) and half-day VIP screening with bilingual physician debrief.',
      'Dedicated English medical escort ($399 flat fee) handles registration, translation, and pharmacy navigation.',
    ],
    paymentAndLogistics: [
      'GCash via Alipay+ and Philippine Visa/Mastercard work widely across Guangzhou.',
      'Written hotel & itinerary confirmation documents supplied within 48 hours to streamline visa application.',
      'Private VIP airport pickup and 90-day post-visit coordinator check-ins.',
    ],
    faqs: [
      {
        q: 'Can you provide hotel and itinerary documentation for Philippine travelers applying for a China visa?',
        a: 'Yes. Once your itinerary is confirmed, our concierge supplies your full written schedule and partner booking details so your visa preparation is straightforward.',
      },
    ],
  },
];
