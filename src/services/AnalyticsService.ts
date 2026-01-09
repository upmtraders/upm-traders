import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';

export type PageView = {
  visitorId: string;
  path: string;
  referrer?: string;
  userAgent?: string;
  language?: string;
  screen?: { width: number; height: number; pixelRatio: number };
  timezone?: string;
  ts?: any;
};

export type AnalyticsEvent = {
  visitorId: string;
  type: string;
  path: string;
  payload?: Record<string, unknown>;
  ts?: any;
};

class AnalyticsService {
  private visitorKey = 'upm_visitor_id';
  private viewsCollection = 'page_views';
  private eventsCollection = 'events';

  getOrCreateVisitorId(): string {
    try {
      const existing = localStorage.getItem(this.visitorKey);
      if (existing) return existing;
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}_${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(this.visitorKey, id);
      return id;
    } catch {
      return `${Date.now()}_${Math.random().toString(36).slice(2)}`;
    }
  }

  async trackPageView(path: string) {
    const visitorId = this.getOrCreateVisitorId();
    const referrer = typeof document !== 'undefined' ? document.referrer : '';
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    const lang = typeof navigator !== 'undefined' ? navigator.language : '';
    const scrW = typeof window !== 'undefined' && window.screen ? window.screen.width : 0;
    const scrH = typeof window !== 'undefined' && window.screen ? window.screen.height : 0;
    const pxR =
      typeof window !== 'undefined' && window.devicePixelRatio ? window.devicePixelRatio : 1;
    const tz = typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : '';

    const raw: PageView = {
      visitorId,
      path,
      referrer: referrer || undefined,
      userAgent: ua || undefined,
      language: lang || undefined,
      screen: { width: scrW, height: scrH, pixelRatio: pxR },
      timezone: tz || undefined,
      ts: serverTimestamp(),
    };

    // Remove undefined fields to satisfy Firestore
    const payload = Object.fromEntries(
      Object.entries(raw).filter(([_, v]) => v !== undefined)
    ) as PageView;

    try {
      await addDoc(collection(db, this.viewsCollection), payload);
    } catch (err) {
      console.warn('Analytics trackPageView failed', err);
    }
  }

  async trackEvent(type: string, path: string, payload?: Record<string, unknown>) {
    const visitorId = this.getOrCreateVisitorId();
    const raw: AnalyticsEvent = {
      visitorId,
      type,
      path,
      payload: payload && Object.keys(payload).length ? payload : undefined,
      ts: serverTimestamp(),
    };
    const event = Object.fromEntries(
      Object.entries(raw).filter(([_, v]) => v !== undefined)
    ) as AnalyticsEvent;
    try {
      await addDoc(collection(db, this.eventsCollection), event);
    } catch (err) {
      console.warn('Analytics trackEvent failed', err);
    }
  }
}

export const analyticsService = new AnalyticsService();
export default analyticsService;
