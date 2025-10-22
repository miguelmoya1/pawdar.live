import { Injectable, isDevMode } from '@angular/core';
import { Capacitor } from '@capacitor/core';

@Injectable()
export class AdsenseServiceImpl {
  #init = false;

  init() {
    if (this.#init) {
      return;
    }

    // Only inject on web (not native iOS/Android)
    if (Capacitor.getPlatform() !== 'web') {
      return;
    }

    // Avoid running in dev or non-browser contexts
    if (isDevMode()) {
      return;
    }

    if (typeof document === 'undefined') {
      return;
    }

    const existing = document.querySelector(
      'script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?"]',
    );

    if (existing) {
      this.#init = true;
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src =
      'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1172067222266495';
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);

    this.#init = true;
  }
}
