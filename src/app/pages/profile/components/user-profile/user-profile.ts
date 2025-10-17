import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { TEST_IDS } from '../../../../constants/test-ids';
import { UserEntity } from '../../../../features/users';

@Component({
  selector: 'app-user-profile',
  imports: [TranslatePipe, NgOptimizedImage],
  template: `
    @if (user(); as user) {
      <div class="flex gap-4 flex-col items-center" [attr.data-testid]="TEST_IDS.profile.userInfo">
        <div class="relative">
          <div
            class="p-[3px] rounded-full bg-[conic-gradient(from_180deg,_color-mix(in_oklab,_var(--mat-sys-primary)_90%,_transparent),_color-mix(in_oklab,_var(--mat-sys-secondary)_90%,_transparent),_color-mix(in_oklab,_var(--mat-sys-tertiary)_90%,_transparent),_color-mix(in_oklab,_var(--mat-sys-primary)_90%,_transparent))]"
          >
            <img
              [ngSrc]="avatarUrl()"
              width="128"
              height="128"
              alt=""
              class="w-32 h-32 rounded-full object-cover shadow-[0_8px_24px_color-mix(in_oklab,_var(--mat-sys-shadow,_black)_20%,_transparent)] bg-surface"
              priority
            />
          </div>
          <div
            class="pointer-events-none absolute inset-0 rounded-full ring-1 ring-[color-mix(in_oklab,_var(--mat-sys-outline)_35%,_transparent)]"
            aria-hidden="true"
          ></div>
        </div>

        <div class="flex flex-col items-center justify-center">
          <p
            class="text-[22px] font-bold leading-tight tracking-[-0.015em] text-center text-on-surface"
            [attr.data-testid]="TEST_IDS.profile.userName"
          >
            {{ user.username || ('PROFILE.USER' | translate) }}
          </p>
          <p
            class="text-muted text-base font-normal leading-normal text-center"
            [attr.data-testid]="TEST_IDS.profile.userEmail"
          >
            {{ user.email || ('PROFILE.NOT_EMAIL_PROVIDER' | translate) }}
          </p>
        </div>
      </div>
    }
  `,
  host: {
    class: 'flex w-full flex-col gap-4 items-center',
  },
})
export class UserProfile {
  protected readonly TEST_IDS = TEST_IDS;
  public readonly user = input.required<UserEntity>();

  protected readonly avatarUrl = computed(() => {
    const src = this.user().photoURL?.trim();
    return src ? src : 'imgs/profile.png';
  });
}
