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

  const defaultDialogData: ConfirmDialogData = {
    title: 'Test Title',
    message: 'Test Message',
  };

  beforeEach(() => {
    vi.clearAllMocks();

    TestBed.configureTestingModule({
      imports: [ConfirmDialog, TranslateModule.forRoot()],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: defaultDialogData },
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
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [ConfirmDialog, TranslateModule.forRoot()],
        providers: [
          {
            provide: MAT_DIALOG_DATA,
            useValue: {
              ...defaultDialogData,
              confirmLabel: 'CUSTOM.DELETE',
            },
          },
          { provide: MatDialogRef, useValue: mockDialogRef },
          TranslateService,
        ],
      });

      const customFixture = TestBed.createComponent(ConfirmDialog);
      const customComponent = customFixture.componentInstance;
      customFixture.detectChanges();

      expect(customComponent.confirmLabel).toBe('CUSTOM.DELETE');
    });

    it('should use custom confirm color when provided', () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [ConfirmDialog, TranslateModule.forRoot()],
        providers: [
          {
            provide: MAT_DIALOG_DATA,
            useValue: {
              ...defaultDialogData,
              confirmColor: 'primary',
            },
          },
          { provide: MatDialogRef, useValue: mockDialogRef },
          TranslateService,
        ],
      });

      const customFixture = TestBed.createComponent(ConfirmDialog);
      const customComponent = customFixture.componentInstance;
      customFixture.detectChanges();

      expect(customComponent.confirmColor).toBe('primary');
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
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [ConfirmDialog, TranslateModule.forRoot()],
        providers: [
          {
            provide: MAT_DIALOG_DATA,
            useValue: {
              ...defaultDialogData,
              allowInput: true,
              inputLabel: 'Input Label',
            },
          },
          { provide: MatDialogRef, useValue: mockDialogRef },
          TranslateService,
        ],
      });

      const customFixture = TestBed.createComponent(ConfirmDialog);
      customFixture.detectChanges();

      const inputField = customFixture.nativeElement.querySelector('mat-form-field');

      expect(inputField).toBeTruthy();
    });

    it('should display custom input label when provided', () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [ConfirmDialog, TranslateModule.forRoot()],
        providers: [
          {
            provide: MAT_DIALOG_DATA,
            useValue: {
              ...defaultDialogData,
              allowInput: true,
              inputLabel: 'CUSTOM.INPUT_LABEL',
            },
          },
          { provide: MatDialogRef, useValue: mockDialogRef },
          TranslateService,
        ],
      });

      const customFixture = TestBed.createComponent(ConfirmDialog);
      customFixture.detectChanges();

      const label = customFixture.nativeElement.querySelector('mat-label');

      expect(label?.textContent).toContain('CUSTOM.INPUT_LABEL');
    });

    it('should include input value in response when confirmed with input', () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [ConfirmDialog, TranslateModule.forRoot()],
        providers: [
          {
            provide: MAT_DIALOG_DATA,
            useValue: {
              ...defaultDialogData,
              allowInput: true,
              inputLabel: 'Reason',
            },
          },
          { provide: MatDialogRef, useValue: mockDialogRef },
          TranslateService,
        ],
      });

      const customFixture = TestBed.createComponent(ConfirmDialog);
      const customComponent = customFixture.componentInstance;
      customFixture.detectChanges();

      // Set input value using the form signal
      customComponent.form.inputValue().value.set('Test input value');
      customFixture.detectChanges();

      const confirmButton = customFixture.nativeElement.querySelector('[data-testid="confirm-ok"]');
      confirmButton?.click();

      const expectedResult: ConfirmDialogResult = {
        confirmed: true,
        inputValue: 'Test input value',
      };

      expect(mockDialogRef.close).toHaveBeenCalledWith(expectedResult);
    });

    it('should trim input value before including in response', () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [ConfirmDialog, TranslateModule.forRoot()],
        providers: [
          {
            provide: MAT_DIALOG_DATA,
            useValue: {
              ...defaultDialogData,
              allowInput: true,
            },
          },
          { provide: MatDialogRef, useValue: mockDialogRef },
          TranslateService,
        ],
      });

      const customFixture = TestBed.createComponent(ConfirmDialog);
      const customComponent = customFixture.componentInstance;
      customFixture.detectChanges();

      customComponent.form.inputValue().value.set('  trimmed value  ');
      customFixture.detectChanges();

      const confirmButton = customFixture.nativeElement.querySelector('[data-testid="confirm-ok"]');
      confirmButton?.click();

      const expectedResult: ConfirmDialogResult = {
        confirmed: true,
        inputValue: 'trimmed value',
      };

      expect(mockDialogRef.close).toHaveBeenCalledWith(expectedResult);
    });

    it('should set inputValue as undefined when input is empty or whitespace', () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [ConfirmDialog, TranslateModule.forRoot()],
        providers: [
          {
            provide: MAT_DIALOG_DATA,
            useValue: {
              ...defaultDialogData,
              allowInput: true,
            },
          },
          { provide: MatDialogRef, useValue: mockDialogRef },
          TranslateService,
        ],
      });

      const customFixture = TestBed.createComponent(ConfirmDialog);
      const customComponent = customFixture.componentInstance;
      customFixture.detectChanges();

      customComponent.form.inputValue().value.set('   ');
      customFixture.detectChanges();

      const confirmButton = customFixture.nativeElement.querySelector('[data-testid="confirm-ok"]');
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
