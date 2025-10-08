import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { describe, expect, it, vi } from 'vitest';
import { PetNotFoundComponent } from './pet-not-found';

describe('PetNotFoundComponent', () => {
  it('emits back when the button is clicked', () => {
    const backSpy = vi.fn();
    const fixture = TestBed.configureTestingModule({
      imports: [PetNotFoundComponent, TranslateModule.forRoot()],
      providers: [provideZonelessChangeDetection()],
    }).createComponent(PetNotFoundComponent);

    fixture.componentInstance.back.subscribe(backSpy);
    fixture.detectChanges();

    const button: HTMLButtonElement | null = fixture.nativeElement.querySelector('button');
    expect(button).toBeTruthy();
    button!.click();

    expect(backSpy).toHaveBeenCalledTimes(1);
  });
});
