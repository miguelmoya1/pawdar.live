import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CooldownButton } from './cooldown-button';

describe('CooldownButton', () => {
  let fixture: ComponentFixture<CooldownButton>;
  let component: CooldownButton;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CooldownButton, TranslateModule.forRoot()],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(CooldownButton);
    component = fixture.componentInstance;
    // Provide required inputs before first change detection
    fixture.componentRef.setInput('idleLabelKey', 'IDLE');
    fixture.componentRef.setInput('cooldownLabelKey', 'IN');
    fixture.componentRef.setInput('seconds', 2);
    fixture.detectChanges();
  });

  it('emits action and starts cooldown disabling the button', () => {
    const spy = vi.fn();
    component.action.subscribe(spy);
    fixture.detectChanges();

    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(btn.disabled).toBe(false);
    btn.click();
    fixture.detectChanges();

    expect(spy).toHaveBeenCalled();
    expect(btn.disabled).toBe(true);
  });
});
