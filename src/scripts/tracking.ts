/**
 * 全站 UTM 归因透传与 0 报错转化埋点工具
 * - 自动捕获落地页 utm_source / utm_medium / utm_campaign / utm_content / gclid / fbclid
 * - 写入 sessionStorage，确保访客在站内逛完工具页/指南页再填表或点 WhatsApp 时仍完整保留来源归因
 */
export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  landing_page?: string;
  referrer?: string;
}

const STORAGE_KEY = 'bb_attribution_v1';

export function captureAttribution(): AttributionData {
  if (typeof window === 'undefined') return {};
  try {
    const existingRaw = sessionStorage.getItem(STORAGE_KEY);
    const existing: AttributionData = existingRaw ? JSON.parse(existingRaw) : {};
    const params = new URLSearchParams(window.location.search);
    const keys: (keyof AttributionData)[] = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
      'gclid',
      'fbclid',
    ];
    let updated = false;
    for (const k of keys) {
      const val = params.get(k);
      if (val) {
        existing[k] = val;
        updated = true;
      }
    }
    if (!existing.landing_page) {
      existing.landing_page = window.location.pathname;
      existing.referrer = document.referrer || 'direct';
      updated = true;
    }
    if (updated) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    }
    return existing;
  } catch {
    return {};
  }
}

export function trackEvent(eventName: string, payload: Record<string, string | number> = {}): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  };
  try {
    if (typeof w.gtag === 'function') {
      w.gtag('event', eventName, payload);
    }
    if (typeof w.fbq === 'function') {
      const fbEvent = eventName === 'generate_lead' ? 'Lead' : 'Contact';
      w.fbq('track', fbEvent, payload);
    }
  } catch {
    // 静默兜底，绝不阻塞用户跳转或表单提交
  }
}
