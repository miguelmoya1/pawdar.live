import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './app';
import { AUTH_SERVICE } from './features/auth';
import { MESSAGING_SERVICE } from './services/impl/messaging.service.contract';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, TranslateModule.forRoot()],
      providers: [
        provideRouter([]),
        provideZonelessChangeDetection(),
        {
          provide: AUTH_SERVICE,
          useValue: { userResource: { hasValue: () => false, value: () => null } },
        },
        // Minimal Firestore stub for AngularFire
        { provide: Firestore, useValue: { app: {} } },
        {
          provide: MESSAGING_SERVICE,
          useValue: { state: () => ({ permission: 'default', hasToken: false, isEnabled: false }) },
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render layout shell', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    // App renders toolbar shell
    expect(compiled.querySelector('app-toolbar')).toBeTruthy();
  });
});
