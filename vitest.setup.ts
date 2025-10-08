import { NgModule, provideZoneChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { afterEach } from 'vitest';

// Initialize Angular testing environment once for Vitest at module load time
// eslint-disable-next-line no-console
console.info('[vitest.setup] attempting Angular test environment init');
@NgModule({ providers: [provideZoneChangeDetection()] })
export class ZoneChangeDetectionModule {}

try {
  // Safe to call multiple times; Angular will throw if already initialized
  TestBed.initTestEnvironment(
    [ZoneChangeDetectionModule, BrowserTestingModule],
    platformBrowserTesting(),
  );
  // eslint-disable-next-line no-console
  console.info('[vitest.setup] Angular test environment initialized');
} catch (e) {
  // eslint-disable-next-line no-console
  console.info('[vitest.setup] Angular test environment already initialized');
}

afterEach(() => {
  // Ensure isolation between specs similar to Jasmine environment
  TestBed.resetTestingModule();
});

if (typeof globalThis.IntersectionObserver === 'undefined') {
  class IntersectionObserverMock implements IntersectionObserver {
    readonly root: Element | Document | null = null;
    readonly rootMargin = '0px';
    readonly thresholds: ReadonlyArray<number> = [];

    disconnect(): void {}

    observe(): void {}

    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }

    unobserve(): void {}
  }

  Object.defineProperty(globalThis, 'IntersectionObserver', {
    configurable: true,
    writable: true,
    value: IntersectionObserverMock,
  });
}
