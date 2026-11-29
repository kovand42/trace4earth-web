import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { EN } from '../i18n/en';
import { HU } from '../i18n/hu';

export type Lang = 'en' | 'hu';
const DICTS: Record<Lang, Record<string, unknown>> = { en: EN, hu: HU };
const STORAGE_KEY = 't4e-lang';

/**
 * Minimal runtime translation service.
 * Keys are dot paths into the dictionaries in src/app/i18n (e.g. "home.hero.title").
 * Missing Hungarian keys fall back to English, so pages can be translated step by step.
 */
@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly doc = inject(DOCUMENT);
  readonly lang = signal<Lang>(this.initial());
  readonly isHu = computed(() => this.lang() === 'hu');

  constructor() {
    effect(() => {
      const l = this.lang();
      this.doc.documentElement.lang = l;
      try { localStorage.setItem(STORAGE_KEY, l); } catch { /* storage unavailable */ }
    });
  }

  set(l: Lang): void { this.lang.set(l); }

  /** Returns a string (or array/object for list content) for the current language. */
  t<T = string>(key: string): T {
    const v = lookup(DICTS[this.lang()], key) ?? lookup(DICTS.en, key);
    return (v ?? key) as T;
  }

  /** List content for templates (@for); typed loosely because template syntax has no generics. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  list(key: string): any[] {
    const v = this.t<unknown>(key);
    return Array.isArray(v) ? v : [];
  }

  private initial(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'hu') return saved;
    } catch { /* ignore */ }
    const nav = typeof navigator !== 'undefined' ? navigator.language : 'en';
    return nav?.toLowerCase().startsWith('hu') ? 'hu' : 'en';
  }
}

function lookup(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), obj);
}
