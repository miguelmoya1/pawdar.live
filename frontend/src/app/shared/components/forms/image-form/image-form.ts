import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  model,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'pawdar-image-form',
  imports: [TranslatePipe, MatIcon],
  host: {
    class:
      'group relative flex aspect-square w-40 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-neutral/30 bg-surface transition-all hover:border-primary hover:bg-surface',
    '(click)': 'openFilePicker()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (preview()) {
      <img [src]="preview()" class="h-full w-full object-cover" alt="Preview" />
      <button
        type="button"
        class="absolute right-2 top-2 cursor-pointer flex h-6 w-6 items-center justify-center rounded-full bg-surface/80 text-neutral shadow-sm backdrop-blur-sm transition-colors hover:bg-surface hover:text-danger"
        (click)="removeFile($event)"
      >
        <mat-icon class="h-4! w-4! text-base! leading-none">close</mat-icon>
      </button>
    } @else {
      <div
        class="flex flex-col items-center gap-2 text-neutral/50 transition-colors group-hover:text-primary"
      >
        <mat-icon class="h-8! w-8! text-3xl!">add_a_photo</mat-icon>
        <span class="text-xs font-medium">{{ 'COMMON.ADD_PHOTO' | translate }}</span>
      </div>
    }

    <input
      #fileInput
      type="file"
      accept="image/jpeg,image/png,image/webp,image/gif"
      class="hidden"
      data-testid="common-image-upload-input"
      (change)="onFileChange($event)"
      (click)="$event.stopPropagation()"
    />
  `,
})
export class ImageForm implements FormValueControl<string | File | null> {
  readonly value = model<string | File | null>(null);
  readonly checked?: undefined;

  protected readonly fileInput = viewChild.required<ElementRef<HTMLInputElement>>('fileInput');
  protected readonly isEmpty = computed(() => this.value() === null);
  protected readonly preview = computed(() => {
    const val = this.value();

    if (val instanceof File) {
      return URL.createObjectURL(val);
    }

    if (typeof val === 'string') {
      return val;
    }

    return null;
  });

  protected openFilePicker() {
    this.fileInput()?.nativeElement.click();
  }

  protected onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      this.value.set(file);
    }
  }

  protected removeFile(event: Event) {
    event.stopPropagation();
    this.value.set(null);
    if (this.fileInput()?.nativeElement) {
      this.fileInput()!.nativeElement.value = '';
    }
  }
}
