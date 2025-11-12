import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ConfirmDialog, ConfirmDialogData, ConfirmDialogResult } from './confirm-dialog';

describe('ConfirmDialog', () => {
  let component: ConfirmDialog;
  let fixture: ComponentFixture<ConfirmDialog>;
  let dialogRef: MatDialogRef<ConfirmDialog>;

  const mockDialogRef = {
    close: vi.fn(),
  };

  const dialogData: ConfirmDialogData = {
    title: 'Test Title',
    message: 'Test Message',
  };

  beforeEach(() => {
    vi.clearAllMocks();

    // Reset dialogData to defaults
    dialogData.title = 'Test Title';
    dialogData.message = 'Test Message';
    dialogData.confirmLabel = undefined;
    dialogData.confirmColor = undefined;
    dialogData.allowInput = undefined;
    dialogData.inputLabel = undefined;

    TestBed.configureTestingModule({
      imports: [ConfirmDialog, TranslateModule.forRoot()],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: dialogData },
        { provide: MatDialogRef, useValue: mockDialogRef },
        TranslateService,
      ],
    });

    fixture = TestBed.createComponent(ConfirmDialog);
    component = fixture.componentInstance;
    dialogRef = TestBed.inject(MatDialogRef);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Basic Dialog', () => {
    it('should display title and message', () => {
      const compiled = fixture.nativeElement;

      expect(compiled.querySelector('h2')?.textContent).toContain('Test Title');
      expect(compiled.querySelector('p')?.textContent).toContain('Test Message');
    });

    it('should use default values when optional fields are not provided', () => {
      expect(component.title).toBe('Test Title');
      expect(component.confirmLabel).toBe('COMMON.CONFIRM');
      expect(component.confirmColor).toBe('warn');
      expect(component.allowInput).toBe(false);
    });

    it('should use custom confirm label when provided', () => {
      dialogData.confirmLabel = 'CUSTOM.DELETE';
      fixture = TestBed.createComponent(ConfirmDialog);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(component.confirmLabel).toBe('CUSTOM.DELETE');
    });

    it('should use custom confirm color when provided', () => {
      dialogData.confirmColor = 'primary';
      fixture = TestBed.createComponent(ConfirmDialog);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(component.confirmColor).toBe('primary');
    });
  });

  describe('User Actions', () => {
    it('should close dialog with confirmed: false when cancel is clicked', () => {
      const cancelButton = fixture.nativeElement.querySelector('[data-testid="confirm-cancel"]');

      cancelButton?.click();

      expect(dialogRef.close).toHaveBeenCalledWith({ confirmed: false });
    });

    it('should close dialog with confirmed: true when confirm is clicked', () => {
      const confirmButton = fixture.nativeElement.querySelector('[data-testid="confirm-ok"]');

      confirmButton?.click();

      expect(dialogRef.close).toHaveBeenCalledWith({ confirmed: true });
    });
  });

  describe('Input Field', () => {
    it('should not display input field when allowInput is false', () => {
      const inputField = fixture.nativeElement.querySelector('mat-form-field');

      expect(inputField).toBeNull();
    });

    it('should display input field when allowInput is true', () => {
      dialogData.allowInput = true;
      dialogData.inputLabel = 'Input Label';
      fixture = TestBed.createComponent(ConfirmDialog);
      fixture.detectChanges();

      const inputField = fixture.nativeElement.querySelector('mat-form-field');

      expect(inputField).toBeTruthy();
    });

    it('should display custom input label when provided', () => {
      dialogData.allowInput = true;
      dialogData.inputLabel = 'CUSTOM.INPUT_LABEL';
      fixture = TestBed.createComponent(ConfirmDialog);
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('mat-label');

      expect(label?.textContent).toContain('CUSTOM.INPUT_LABEL');
    });

    it('should include input value in response when confirmed with input', () => {
      dialogData.allowInput = true;
      dialogData.inputLabel = 'Reason';
      fixture = TestBed.createComponent(ConfirmDialog);
      component = fixture.componentInstance;
      fixture.detectChanges();

      // Set input value using the form signal
      component.form.inputValue().value.set('Test input value');
      fixture.detectChanges();

      const confirmButton = fixture.nativeElement.querySelector('[data-testid="confirm-ok"]');
      confirmButton?.click();

      const expectedResult: ConfirmDialogResult = {
        confirmed: true,
        inputValue: 'Test input value',
      };

      expect(mockDialogRef.close).toHaveBeenCalledWith(expectedResult);
    });

    it('should trim input value before including in response', () => {
      dialogData.allowInput = true;
      fixture = TestBed.createComponent(ConfirmDialog);
      component = fixture.componentInstance;
      fixture.detectChanges();

      component.form.inputValue().value.set('  trimmed value  ');
      fixture.detectChanges();

      const confirmButton = fixture.nativeElement.querySelector('[data-testid="confirm-ok"]');
      confirmButton?.click();

      const expectedResult: ConfirmDialogResult = {
        confirmed: true,
        inputValue: 'trimmed value',
      };

      expect(mockDialogRef.close).toHaveBeenCalledWith(expectedResult);
    });

    it('should set inputValue as undefined when input is empty or whitespace', () => {
      dialogData.allowInput = true;
      fixture = TestBed.createComponent(ConfirmDialog);
      component = fixture.componentInstance;
      fixture.detectChanges();

      component.form.inputValue().value.set('   ');
      fixture.detectChanges();

      const confirmButton = fixture.nativeElement.querySelector('[data-testid="confirm-ok"]');
      confirmButton?.click();

      const expectedResult: ConfirmDialogResult = {
        confirmed: true,
        inputValue: undefined,
      };

      expect(mockDialogRef.close).toHaveBeenCalledWith(expectedResult);
    });
  });

  describe('UI Elements', () => {
    it('should have cancel button with correct test id', () => {
      const cancelButton = fixture.nativeElement.querySelector('[data-testid="confirm-cancel"]');

      expect(cancelButton).toBeTruthy();
      expect(cancelButton?.tagName).toBe('BUTTON');
    });

    it('should have confirm button with correct test id', () => {
      const confirmButton = fixture.nativeElement.querySelector('[data-testid="confirm-ok"]');

      expect(confirmButton).toBeTruthy();
      expect(confirmButton?.tagName).toBe('BUTTON');
    });

    it('should have cdkFocusInitial on confirm button', () => {
      const confirmButton = fixture.nativeElement.querySelector('[data-testid="confirm-ok"]');

      expect(confirmButton?.hasAttribute('cdkFocusInitial')).toBe(true);
    });
  });
});
