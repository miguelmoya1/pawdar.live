import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { CooldownButton } from './cooldown-button';

describe('CooldownButton', () => {
  let fixture: ComponentFixture<CooldownButton>;
  let component: CooldownButton;

  beforeAll(async () => {
    try {
      if (typeof process !== 'undefined' && process.versions?.node) {
        const { readFileSync } = await import('node:fs');
        const { ɵresolveComponentResources: resolveComponentResources } = await import(
          '@angular/core'
        );

        await resolveComponentResources((url) =>
          Promise.resolve(readFileSync(new URL(url, import.meta.url), 'utf-8')),
        );
      }
    } catch {
      return;
    }
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CooldownButton, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(CooldownButton);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('idleLabelKey', 'IDLE_LABEL');
    fixture.componentRef.setInput('cooldownLabelKey', 'COOLDOWN_LABEL');

    fixture.detectChanges();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should have default testId', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('data-testid')).toBe('common-cooldown-button');
    });

    it('should be enabled by default', () => {
      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
      expect(button.disabled).toBe(false);
      expect(component.isDisabled()).toBe(false);
    });

    it('should show idle label when cooldown is 0', () => {
      fixture.componentRef.setInput('idleLabelKey', 'MY_IDLE_LABEL');
      TestBed.tick();

      const span = fixture.nativeElement.querySelector('span');
      expect(span.textContent?.trim()).toBe('MY_IDLE_LABEL');
    });

    it('should have default seconds of 5', () => {
      expect(component.seconds()).toBe(5);
    });

    it('should display icon when provided', () => {
      fixture.componentRef.setInput('icon', 'send');
      TestBed.tick();

      const icon = fixture.nativeElement.querySelector('mat-icon');
      expect(icon).toBeTruthy();
      expect(icon.textContent).toBe('send');
    });

    it('should not display icon when not provided', () => {
      const icon = fixture.nativeElement.querySelector('mat-icon');
      expect(icon).toBeNull();
    });
  });

  describe('Disabled State', () => {
    it('should be disabled when disabled input is true', () => {
      fixture.componentRef.setInput('disabled', true);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
      expect(button.disabled).toBe(true);
      expect(component.isDisabled()).toBe(true);
    });

    it('should not emit action when clicked while disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      TestBed.tick();

      const actionSpy = vi.fn();
      component.action.subscribe(actionSpy);

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
      button.click();

      expect(actionSpy).not.toHaveBeenCalled();
    });

    it('should update aria-disabled attribute', () => {
      fixture.componentRef.setInput('disabled', true);
      TestBed.tick();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-disabled')).toBe('true');

      fixture.componentRef.setInput('disabled', false);
      TestBed.tick();
      expect(button.getAttribute('aria-disabled')).toBe('false');
    });
  });

  describe('Click and Action Emission', () => {
    it('should emit action when clicked', () => {
      fixture.componentRef.setInput('seconds', 2);
      TestBed.tick();

      const actionSpy = vi.fn();
      component.action.subscribe(actionSpy);

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
      button.click();

      expect(actionSpy).toHaveBeenCalledTimes(1);
    });

    it('should disable button after click', () => {
      fixture.componentRef.setInput('seconds', 2);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

      expect(button.disabled).toBe(false);
      button.click();
      fixture.detectChanges();
      expect(button.disabled).toBe(true);
    });

    it('should not emit action when clicked during cooldown', () => {
      fixture.componentRef.setInput('seconds', 2);
      TestBed.tick();

      const actionSpy = vi.fn();
      component.action.subscribe(actionSpy);

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
      button.click();
      expect(actionSpy).toHaveBeenCalledTimes(1);

      // Try clicking again immediately
      button.click();
      vi.advanceTimersByTime(100);
      expect(actionSpy).toHaveBeenCalledTimes(1); // Still only 1 call
    });
  });

  describe('Cooldown Behavior', () => {
    it('should start cooldown when clicked', () => {
      fixture.componentRef.setInput('seconds', 3);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

      button.click();
      fixture.detectChanges();

      expect(component.cooldown()).toBe(3);
      expect(button.disabled).toBe(true);
    });

    it('should countdown every second', () => {
      fixture.componentRef.setInput('seconds', 3);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

      button.click();
      expect(component.cooldown()).toBe(3);

      vi.advanceTimersByTime(1000);
      expect(component.cooldown()).toBe(2);

      vi.advanceTimersByTime(1000);
      expect(component.cooldown()).toBe(1);

      vi.advanceTimersByTime(1000);
      expect(component.cooldown()).toBe(0);
    });

    it('should re-enable button after cooldown completes', () => {
      fixture.componentRef.setInput('seconds', 2);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

      button.click();
      expect(button.disabled).toBe(true);

      vi.advanceTimersByTime(2000);
      fixture.detectChanges();

      expect(component.cooldown()).toBe(0);
      expect(button.disabled).toBe(false);
    });

    it('should display cooldown label with seconds during cooldown', () => {
      fixture.componentRef.setInput('idleLabelKey', 'IDLE');
      fixture.componentRef.setInput('cooldownLabelKey', 'WAIT');
      fixture.componentRef.setInput('seconds', 3);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
      button.click();
      fixture.detectChanges();

      const span = fixture.nativeElement.querySelector('span');
      expect(span.textContent?.trim()).toContain('WAIT');
    });

    it('should return to idle label after cooldown completes', () => {
      fixture.componentRef.setInput('idleLabelKey', 'READY');
      fixture.componentRef.setInput('cooldownLabelKey', 'WAIT');
      fixture.componentRef.setInput('seconds', 1);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
      const span = fixture.nativeElement.querySelector('span');

      expect(span.textContent?.trim()).toBe('READY');

      button.click();
      fixture.detectChanges();
      expect(span.textContent?.trim()).toContain('WAIT');

      vi.advanceTimersByTime(1000);
      fixture.detectChanges();
      expect(span.textContent?.trim()).toBe('READY');
    });

    it('should handle seconds input of 0 by not starting cooldown', () => {
      fixture.componentRef.setInput('seconds', 0);
      TestBed.tick();

      const actionSpy = vi.fn();
      component.action.subscribe(actionSpy);

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
      button.click();
      fixture.detectChanges();

      expect(actionSpy).toHaveBeenCalled();
      expect(component.cooldown()).toBe(0);
      expect(button.disabled).toBe(false);
    });

    it('should handle negative seconds by treating as 0', () => {
      fixture.componentRef.setInput('seconds', -5);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

      button.click();
      fixture.detectChanges();

      expect(component.cooldown()).toBe(0);
      expect(button.disabled).toBe(false);
    });

    it('should floor decimal seconds', () => {
      fixture.componentRef.setInput('seconds', 2.7);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

      button.click();
      expect(component.cooldown()).toBe(2); // Should floor to 2

      vi.advanceTimersByTime(2000);
      expect(component.cooldown()).toBe(0);
    });
  });

  describe('Manual Start', () => {
    it('should start cooldown manually via start() method', () => {
      fixture.componentRef.setInput('seconds', 2);
      TestBed.tick();

      component.start();
      expect(component.cooldown()).toBe(2);
      expect(component.isDisabled()).toBe(true);

      vi.advanceTimersByTime(2000);
      expect(component.cooldown()).toBe(0);
      expect(component.isDisabled()).toBe(false);
    });

    it('should reset cooldown if start() called during active cooldown', () => {
      fixture.componentRef.setInput('seconds', 3);
      TestBed.tick();

      component.start();
      expect(component.cooldown()).toBe(3);

      vi.advanceTimersByTime(1000);
      expect(component.cooldown()).toBe(2);

      // Start again - should reset to 3
      component.start();
      expect(component.cooldown()).toBe(3);

      vi.advanceTimersByTime(3000);
      expect(component.cooldown()).toBe(0);
    });
  });

  describe('Cleanup', () => {
    it('should clear timer on destroy', () => {
      fixture.componentRef.setInput('seconds', 5);
      TestBed.tick();

      const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

      button.click();
      expect(component.cooldown()).toBe(5);

      component.ngOnDestroy();
      vi.advanceTimersByTime(1000);

      // Cooldown should not have changed after destroy
      expect(component.cooldown()).toBe(5);
    });

    it('should not throw error when destroying without active timer', () => {
      expect(() => component.ngOnDestroy()).not.toThrow();
    });
  });

  describe('UI Elements', () => {
    it('should have button with correct test id', () => {
      const button = fixture.nativeElement.querySelector('[data-testid="common-cooldown-button"]');
      expect(button).toBeTruthy();
      expect(button.tagName).toBe('BUTTON');
    });

    it('should have type="button"', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('type')).toBe('button');
    });

    it('should apply matButton appearance', () => {
      fixture.componentRef.setInput('matButtonAppearance', 'filled');

      TestBed.tick();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.hasAttribute('mat-filled-button')).toBe(true);
    });
  });
});
