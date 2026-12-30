export interface CurrencyPrice {
  usd: number;
  cny: number;
  label: string;
}

/**
 * 全站单一事实配置中心（Single Source of Truth）
 * ---------------------------------------------------------
 * 上线前只需修改本文件即可 10 秒完成全站品牌名、免费域名/自有域名、
 * 真实 WhatsApp / 微信 / 邮箱、免费收信表单 Key 与统计代码切换。
 */
export const SITE = {
  brandName: 'DAOPANDATOURING CARE',
  brandTagline: 'Greater Bay Area Medical Wellness & Esthetic Dentistry Concierge',
  shortTagline: 'International Patient Coordination · Guangzhou & GBA',
  // 主域名：免费简短 Vercel 域名 https://daopanda.vercel.app
  siteUrl: 'https://daopanda.vercel.app',
  foundedYear: 2026,
  legalEntity: 'DAOPANDATOURING CARE',
  location: 'Guangzhou & Foshan, Greater Bay Area, China',

  // 真实联系方式
  contact: {
    email: '124128787@qq.com',
    whatsappDigits: '8615680518131',
    whatsappDisplay: '+86 156 8051 8131',
    wechatId: 'WeChat QR Concierge',
    whatsappQr: '/images/qr-whatsapp.webp',
    wechatQr: '/images/qr-wechat.webp',
    serviceHours: 'Daily 09:00–21:00 (GMT+8 / Singapore Time)',
    replyPromise: 'Average reply within 15 minutes during service hours',
  },

  /**
   * 0 元免服务器在线表单接收配置
   * 推荐注册免费 Web3Forms (https://web3forms.com) 拿到 access_key 填入下方；
   * 即使留空，用户提交表单也会自动拼接完整结构化需求并一键打开 WhatsApp + 邮件备用，零故障开箱即用。
   */
  forms: {
    // Web3Forms 公开前端表单标识符（非私密密钥，支持 PUBLIC_WEB3FORMS_KEY 环境变量覆盖）
    web3FormsAccessKey: import.meta.env.PUBLIC_WEB3FORMS_KEY || '14d71a9a-5227-4863-ad66-5cdeaa3d4978',
    formspreeEndpoint: '',
  },

  /**
   * 搜索引擎站长验证与免费流量分析（留空则不注入，保证 0 报错与隐私洁净）
   */
  analytics: {
    googleSiteVerification: '', // Google Search Console HTML 标记 content 值
    cloudflareBeaconToken: '',  // Cloudflare Web Analytics 免费 Token
    ga4MeasurementId: '',       // 例如 G-XXXXXXXXXX
    metaPixelId: '',            // 例如 123456789012345
    googleAdsId: '',            // 例如 AW-XXXXXXXXXX
  },

  // 复刻对标站 5 大核心信任承诺
  trustPromises: [
    {
      title: 'Free Hospital & Clinic Match',
      detail: 'No-obligation review & custom itinerary options',
    },
    {
      title: 'Reply in 15 Minutes',
      detail: 'Human English & bilingual coordinators (09:00–21:00 GMT+8)',
    },
    {
      title: 'Written Plan in 48 Hours',
      detail: 'Itemized hospital, dental & travel breakdown before you fly',
    },
    {
      title: 'Transparent Itemized Pricing',
      detail: 'Hospital & clinic fees quoted directly — zero hidden markups',
    },
    {
      title: '90-Day Post-Visit Follow-Up',
      detail: 'Day 1, 7, 30 & 90 check-ins + bilingual report support',
    },
  ],

  // 透明参考价格锚点（集中管理，全站卡片与计算器同步读取）
  pricing: {
    medicalEscortUsd: 399,
    medicalEscortHours: 8,
    checkupTourFromUsd: 2680,
    veneersTiers: [
      {
        id: 'cast',
        name: 'Cast Ceramic',
        subtitle: 'Refined translucency & clean color correction',
        usd: 1520,
        cny: 10880,
        pieces: 16,
        image: '/images/veneers/mat-cast-ceramic.webp',
        badge: 'Essential',
      },
      {
        id: 'platinum',
        name: 'Platinum Ceramic',
        subtitle: 'Enhanced durability & luminous pearlescent finish',
        usd: 2480,
        cny: 17800,
        pieces: 16,
        image: '/images/veneers/mat-platinum-ceramic.webp',
        badge: 'Most Popular',
      },
      {
        id: 'enamel',
        name: 'Enamel Ceramic',
        subtitle: 'Bio-mimetic layered enamel depth for natural light diffusion',
        usd: 3720,
        cny: 26800,
        pieces: 16,
        image: '/images/veneers/mat-enamel-ceramic.webp',
        badge: 'Executive',
      },
      {
        id: 'glaze',
        name: 'Glaze Ceramic',
        subtitle: 'Flagship bespoke artisan glazing & ultra-high stain resistance',
        usd: 5100,
        cny: 36800,
        pieces: 16,
        image: '/images/veneers/mat-glaze-ceramic.webp',
        badge: 'Signature Flagship',
      },
    ],
  },

  // 语种导航标识（10 大语种入口 + 核心客源国页）
  languages: [
    { code: 'en', label: 'English (Global)', href: '/' },
    { code: 'zh', label: '中文 (新加坡/大马/海外华人)', href: '/zh' },
    { code: 'ru', label: 'Русский (Россия / СНГ)', href: '/ru' },
    { code: 'ar', label: 'العربية (UAE / GCC)', href: '/ar' },
    { code: 'th', label: 'ภาษาไทย (Thailand)', href: '/th' },
    { code: 'ms', label: 'Bahasa Melayu (Malaysia)', href: '/ms' },
    { code: 'id', label: 'Bahasa Indonesia', href: '/id' },
    { code: 'vi', label: 'Tiếng Việt (Vietnam)', href: '/vi' },
    { code: 'ko', label: '한국어 (Korea)', href: '/ko' },
    { code: 'ja', label: '日本語 (Japan)', href: '/ja' },
    { code: 'sg', label: '🇸🇬 From Singapore', href: '/from/singapore' },
    { code: 'au', label: '🇦🇺 From Australia', href: '/from/australia' },
    { code: 'uk', label: '🇬🇧 From United Kingdom', href: '/from/uk' },
    { code: 'us', label: '🇺🇸 From United States', href: '/from/usa' },
    { code: 'ae', label: '🇦🇪 From UAE & GCC', href: '/from/uae' },
  ],

  disclaimerShort:
    'DAOPANDATOURING CARE is an independent international medical travel and patient coordination service — not a hospital or medical provider. All clinical diagnoses, health screenings, TCM therapies, and dental procedures are performed solely by licensed physicians and accredited partner institutions in China.',
} as const;

export function buildWhatsAppUrl(prefillMessage: string): string {
  const text = encodeURIComponent(prefillMessage);
  return `https://wa.me/${SITE.contact.whatsappDigits}?text=${text}`;
}
