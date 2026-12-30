export interface VideoStory {
  id: string;
  type: 'mp4' | 'youtube';
  badge: string;
  title: string;
  subtitle: string;
  metricHighlight: string;
  sourceLabel: string;
  poster: string;
  videoSrc?: string;
  vttSrc?: string;
  youtubeId?: string;
  aspect: 'landscape' | 'portrait';
  summary: string;
  citations: { label: string; url: string }[];
}

export const VIDEO_STORIES: VideoStory[] = [
  {
    id: 'uk-couple-shenzhen',
    type: 'youtube',
    badge: 'Patients’ Own Uncut Footage · Shenzhen',
    title: '“Treated in an hour, 3,000 km from home.”',
    subtitle: 'A British couple filmed their entire walk-in hospital visit in Shenzhen — registration, specialist consultation, diagnostics, and pharmacy pickup completed in one hour.',
    metricHighlight: '1 Hour · Walk-In to Treatment in Hand',
    sourceLabel: 'YouTube Original Video · Walk-In Care',
    poster: '/videos/uk-couple-shenzhen-poster.webp',
    youtubeId: 'p12QqUu4Vec',
    aspect: 'landscape',
    summary:
      'Uncut real-world walk-through showing transparent upfront hospital fees, rapid diagnostic turnaround, and calm modern clinic infrastructure in Guangdong.',
    citations: [
      { label: 'Watch on YouTube', url: 'https://www.youtube.com/watch?v=p12QqUu4Vec' },
    ],
  },
  {
    id: 'nauru-president-tcm',
    type: 'mp4',
    badge: 'Global Times Report · TCM Acupuncture',
    title: '“No medicine, no surgery. It was like magic.”',
    subtitle: 'Nauru’s President David Adeang returned to the gym the very same day after Chinese medical team acupuncture — and visited Xi’an TCM Hospital in Nov 2026 to express thanks.',
    metricHighlight: 'Same Day Back in the Gym After Acupuncture',
    sourceLabel: 'Global Times · English Subtitles Included',
    poster: '/videos/nauru-president-tcm-poster.webp',
    videoSrc: '/videos/nauru-president-tcm.mp4',
    vttSrc: '/videos/nauru-president-tcm.en.vtt',
    aspect: 'portrait',
    summary:
      'Documented by Global Times, Xinhua, and The Paper — highlighting how traditional Chinese meridian therapy delivers tangible recovery without invasive intervention.',
    citations: [
      { label: 'Xinhua News', url: 'https://www.news.cn/world/20260921/65c12e8f910246d8ab1fd0abf6d6d410/c.html' },
      { label: 'The Paper', url: 'https://www.thepaper.cn/newsDetail_forward_34468297' },
    ],
  },
  {
    id: 'shanghai-cancer-pill',
    type: 'mp4',
    badge: 'Yangtse Evening Post · Targeted Oncology',
    title: 'He flew to Shanghai for his mother’s cancer pill.',
    subtitle: 'American son Max Doppelt traveled to Shanghai for Sunvozertinib (a targeted EGFR exon 20 therapy) before US commercial availability — 19 months later, her tumor remains largely controlled.',
    metricHighlight: '19 Months · Disease Largely Under Control',
    sourceLabel: 'Yangtse Evening Post · KFF Health News',
    poster: '/videos/china-cancer-drug-son-poster.webp',
    videoSrc: '/videos/china-cancer-drug-son.mp4',
    vttSrc: '/videos/china-cancer-drug-son.en.vtt',
    aspect: 'portrait',
    summary:
      'Covered internationally by KFF Health News, The Star, and Shanghai Daily, demonstrating China’s rapid clinical biotech progress and accessible specialist pathways.',
    citations: [
      { label: 'KFF Health News', url: 'https://kffhealthnews.org/health-industry/china-cancer-drugs-foreign-travel-pharma-biotech-fda-regulation-clinical-trials/' },
      { label: 'Shanghai Daily', url: 'https://www.citynewsservice.cn/articles/shanghaidaily/news/26-boxes-of-hope-an-american-sons-cancer-drug-mission-to-shanghai-xm5gol0k' },
    ],
  },
];
