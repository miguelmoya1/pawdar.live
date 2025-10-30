import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-pet-attributes',
  imports: [MatIcon, TranslatePipe],
  template: `
    <section class="mb-6">
      <h2 class="text-lg font-bold text-on-surface border-b border-outline pb-3 mb-4">
        {{ 'PET_DETAIL.DETAILS' | translate }}
      </h2>

      <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 text-on-surface">
        <div class="flex items-start gap-3">
          <mat-icon class="text-muted">pets</mat-icon>
          <div>
            <div class="text-sm text-muted">
              {{ 'PET_DETAIL.TYPE' | translate }}
            </div>
            <div class="font-medium text-on-surface">
              {{ type() | translate }}
            </div>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <mat-icon class="text-muted">shield</mat-icon>
          <div>
            <div class="text-sm text-muted">
              {{ 'PET_DETAIL.BREED' | translate }}
            </div>
            <div class="font-medium text-on-surface">{{ breed() }}</div>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <mat-icon class="text-muted">calendar_today</mat-icon>
          <div>
            <div class="text-sm text-muted">
              {{ 'PET_DETAIL.AGE' | translate }}
            </div>
            <div class="font-medium text-on-surface">
              {{ ageLabel() }} {{ ageLabel() !== '-' ? ('PET_DETAIL.YEARS' | translate) : '' }}
            </div>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <mat-icon class="text-muted">wc</mat-icon>
          <div>
            <div class="text-sm text-muted">
              {{ 'PET_DETAIL.SEX' | translate }}
            </div>
            <div class="font-medium text-on-surface">
              {{
                sex() === 'MALE'
                  ? ('PET_FORM.SEX_MALE' | translate)
                  : ('PET_FORM.SEX_FEMALE' | translate)
              }}
            </div>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <mat-icon class="text-muted">format_color_fill</mat-icon>
          <div>
            <div class="text-sm text-muted">
              {{ 'PET_DETAIL.COLOR' | translate }}
            </div>
            <div class="font-medium text-on-surface">{{ color() }}</div>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <mat-icon class="text-muted">crop_square</mat-icon>
          <div>
            <div class="text-sm text-muted">
              {{ 'PET_DETAIL.SIZE' | translate }}
            </div>
            <div class="font-medium text-on-surface">
              {{
                size() === 'SMALL'
                  ? ('PET_FORM.SIZE_SMALL' | translate)
                  : size() === 'MEDIUM'
                    ? ('PET_FORM.SIZE_MEDIUM' | translate)
                    : ('PET_FORM.SIZE_LARGE' | translate)
              }}
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PetAttributesComponent {
  public readonly type = input.required<string>();
  public readonly breed = input.required<string | null>();
  public readonly ageLabel = input.required<string>();
  public readonly sex = input.required<'MALE' | 'FEMALE'>();
  public readonly color = input.required<string | null>();
  public readonly size = input.required<'SMALL' | 'MEDIUM' | 'LARGE'>();
}
