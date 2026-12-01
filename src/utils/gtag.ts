// Google Analytics 4 ユーティリティ
// Measurement ID は環境変数から取得（未設定時は index.html で読み込んでいる本番タグと同じIDに揃える）
export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-946EWSKPB9';

// gtag関数の型定義
declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'js',
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void;
    dataLayer: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

/** localhost・自動テスト（navigator.webdriver）・自己除外フラグ時は送信しない */
export const isAnalyticsBlocked = (): boolean => {
  if (typeof window === 'undefined') return true;
  const host = window.location?.hostname ?? '';
  if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]') return true;
  if (typeof navigator !== 'undefined' && navigator.webdriver) return true;
  if (window[`ga-disable-${GA_MEASUREMENT_ID}`]) return true;
  return false;
};

// gtag が読み込まれているか（広告ブロッカー等で欠落する場合がある）
const canSendGtag = () =>
  Boolean(GA_MEASUREMENT_ID) &&
  !isAnalyticsBlocked() &&
  typeof window !== 'undefined' &&
  typeof window.gtag === 'function';

// ページビュー計測（SPAでのルート変更時に使用）
export const pageview = (url: string) => {
  if (!canSendGtag()) return;
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: url,
  });
};

// 問い合わせ導線クリック（GA4キーイベント）
// mailto / tel リンクのクリックを一括捕捉するグローバルリスナーを設置する。
// 個々のCTAコンポーネントに手を入れずに全ページ・将来のページも網羅するための方式。
// イベント名 cta_click はGA4プロパティ側で既にキーイベント登録済みの名前に合わせている。
export const attachContactClickTracking = () => {
  if (typeof document === 'undefined') return () => {};
  const handler = (e: MouseEvent) => {
    const anchor = (e.target as Element | null)?.closest?.('a[href^="mailto:"], a[href^="tel:"]');
    if (!anchor || !canSendGtag()) return;
    const href = anchor.getAttribute('href') || '';
    const audience = anchor.getAttribute('data-audience') || (window.location.pathname.startsWith('/for-juku') || window.location.pathname.startsWith('/service') ? 'juku' : 'general');
    window.gtag('event', 'cta_click', {
      contact_method: href.startsWith('tel:') ? 'tel' : 'mailto',
      audience,
      link_text: (anchor.textContent || '').trim().slice(0, 100),
      page_path: window.location.pathname,
    });
  };
  document.addEventListener('click', handler, true);
  return () => document.removeEventListener('click', handler, true);
};

// カスタムイベント計測
type GTagEvent = {
  action: string;
  category: string;
  label?: string;
  value?: number;
};

export const event = ({ action, category, label, value }: GTagEvent) => {
  if (!canSendGtag()) return;
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// 保護者向けCTA / 学習塾向けCTA の分離計測
export const trackParentCta = (ctaName: string, destination: string) => {
  if (!canSendGtag()) return;
  window.gtag('event', 'parent_cta_click', {
    event_category: 'parent_portal',
    event_label: ctaName,
    link_url: destination,
    page_path: window.location.pathname,
  });
};

// ストアカ講座・講師ページへの外部CTA計測
// 専用イベント staca_lecture_cta_click + GA4推奨 select_content + 保護者ポータル共通 parent_cta_click を送信
export const trackStreetAcademyCta = (ctaName: string, destination: string) => {
  if (!canSendGtag()) return;
  const pagePath = window.location.pathname;
  window.gtag('event', 'staca_lecture_cta_click', {
    event_category: 'street_academy',
    event_label: ctaName,
    link_url: destination,
    page_path: pagePath,
  });
  window.gtag('event', 'select_content', {
    content_type: 'street_academy',
    item_id: ctaName,
    event_category: 'street_academy',
    event_label: ctaName,
    link_url: destination,
    page_path: pagePath,
  });
  trackParentCta(ctaName, destination);
};

export const trackJukuCta = (ctaName: string, destination: string) => {
  if (!canSendGtag()) return;
  window.gtag('event', 'juku_cta_click', {
    event_category: 'juku_portal',
    event_label: ctaName,
    link_url: destination,
    page_path: window.location.pathname,
  });
};

// コンバージョンイベント（推奨イベント名を使用）
export const trackConversion = {
  // フォーム送信
  formSubmit: (formName: string) => {
    event({
      action: 'generate_lead',
      category: 'engagement',
      label: formName,
    });
  },

  // CTAボタンクリック
  ctaClick: (ctaName: string, destination?: string) => {
    if (!canSendGtag()) return;
    event({
      action: 'select_content',
      category: 'cta',
      label: ctaName,
    });
    window.gtag('event', 'click', {
      event_category: 'cta_button',
      event_label: ctaName,
      link_url: destination,
    });
  },

  // 外部リンククリック
  outboundClick: (url: string, linkText: string) => {
    if (!canSendGtag()) return;
    window.gtag('event', 'click', {
      event_category: 'outbound',
      event_label: linkText,
      link_url: url,
    });
  },

  // サービスページ閲覧
  viewService: (serviceName: string) => {
    event({
      action: 'view_item',
      category: 'service',
      label: serviceName,
    });
  },
};
