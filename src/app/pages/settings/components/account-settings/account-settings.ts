import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatOption } from '@angular/material/core';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatSelect } from '@angular/material/select';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LANG_STORAGE_KEY, SUPPORTED_LANGS, type SupportedLang } from '../../../../constants/i18n';
import { THEME_SERVICE, type ThemeService } from '../../../../services';

@Component({
  selector: 'app-account-settings',
  imports: [ReactiveFormsModule, TranslatePipe, MatFormField, MatLabel, MatSelect, MatOption],
  template: `
    <section class="p-4 rounded-lg border border-outline">
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <mat-form-field appearance="outline" class="w-full">
            <mat-label>{{ 'SETTINGS.LANGUAGE' | translate }}</mat-label>
            <mat-select [value]="currentLang()" (valueChange)="onLangChange($event)">
              @for (lang of languages; track lang.code) {
                <mat-option [value]="lang.code">{{ lang.labelKey | translate }}</mat-option>
              }
            </mat-select>
          </mat-form-field>
        </div>
        <div>
          <mat-form-field appearance="outline" class="w-full">
            <mat-label>{{ 'SETTINGS.THEME' | translate }}</mat-label>
            <mat-select [value]="theme()" (valueChange)="onThemeChange($event)">
              <mat-option value="system">{{ 'SETTINGS.THEME_SYSTEM' | translate }}</mat-option>
              <mat-option value="light">{{ 'SETTINGS.THEME_LIGHT' | translate }}</mat-option>
              <mat-option value="dark">{{ 'SETTINGS.THEME_DARK' | translate }}</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </div>
    </section>
  `,
})
export class AccountSettingsComponent {
  readonly #i18n = inject(TranslateService);
  readonly #theme = inject<ThemeService>(THEME_SERVICE);

  protected readonly currentLang = signal(this.#i18n.getCurrentLang());
  protected readonly languages = SUPPORTED_LANGS.map((code) => ({
    code,
    labelKey: `LANG.${code.toUpperCase()}` as const,
  }));
  protected readonly theme = this.#theme.preference;

  onLangChange(lang: SupportedLang) {
    this.#i18n.use(lang);
    this.currentLang.set(lang);
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
  }
  onThemeChange(pref: 'system' | 'light' | 'dark') {
    this.#theme.setPreference(pref);
  }
}
