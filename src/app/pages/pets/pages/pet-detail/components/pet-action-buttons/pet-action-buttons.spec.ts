import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { describe, expect, it, vi } from 'vitest';
import { PetActionButtonsComponent } from './pet-action-buttons';

const petMock = {
  uid: 'p1',
  name: 'Firulais',
  status: 'MISSING',
} as any; // Minimal subset required

function createComponent(
  inputs: Partial<
    Record<'showFound' | 'showReport' | 'showManage' | 'statusUpdating', boolean>
  > = {},
) {
  const fixture = TestBed.configureTestingModule({
    imports: [PetActionButtonsComponent, TranslateModule.forRoot()],
    providers: [provideZonelessChangeDetection()],
  }).createComponent(PetActionButtonsComponent);
  // setInput is the supported way for InputSignal assignment
  fixture.componentRef.setInput('pet', petMock);
  fixture.componentRef.setInput('showFound', inputs.showFound ?? true);
  fixture.componentRef.setInput('showReport', inputs.showReport ?? true);
  fixture.componentRef.setInput('showManage', inputs.showManage ?? true);
  fixture.componentRef.setInput('statusUpdating', inputs.statusUpdating ?? false);
  fixture.detectChanges();
  return fixture;
}

describe('PetActionButtonsComponent', () => {
  it('renders buttons according to flags', () => {
    const fixture = createComponent({ showFound: true, showReport: false, showManage: false });
    const html: string = fixture.nativeElement.innerHTML;
    // May display translation key if no loader is configured
    expect(html).toMatch(/I_FOUND_PET|PET_DETAIL.I_FOUND_PET/);
    expect(html).not.toMatch(/PET_DETAIL.REPORT/);
  });

  it('emits events when buttons are clicked', () => {
    const fixture = createComponent({ showFound: true, showReport: true, showManage: true });
    const cmp = fixture.componentInstance;
    const reportSightingSpy = vi.fn();
    const reportPetSpy = vi.fn();
    const changeStatusSpy = vi.fn();
    const editSpy = vi.fn();
    const deleteSpy = vi.fn();

    cmp.reportSighting.subscribe(reportSightingSpy);
    cmp.reportPet.subscribe(reportPetSpy);
    cmp.changeStatus.subscribe(changeStatusSpy);
    cmp.editPet.subscribe(editSpy);
    cmp.deletePet.subscribe(deleteSpy);

    fixture.detectChanges();
    const buttons: HTMLButtonElement[] = [...fixture.nativeElement.querySelectorAll('button')];
    // Expected order: found, report, status, edit, delete
    buttons[0].click();
    buttons[1].click();
    buttons[2].click();
    buttons[3].click();
    buttons[4].click();

    expect(reportSightingSpy).toHaveBeenCalledWith('p1');
    expect(reportPetSpy).toHaveBeenCalledWith('p1');
    expect(changeStatusSpy).toHaveBeenCalledWith(petMock);
    expect(editSpy).toHaveBeenCalledWith(petMock);
    expect(deleteSpy).toHaveBeenCalledWith(petMock);
  });

  it('disables manage buttons when statusUpdating is true', () => {
    const fixture = createComponent({ showManage: true, statusUpdating: true });
    const buttons: HTMLButtonElement[] = [...fixture.nativeElement.querySelectorAll('button')];
    // Manage includes 3 last buttons when all flags true; here showFound default true, showReport default true
    const manageButtons = buttons.slice(-3);
    expect(manageButtons).toHaveLength(3);
    expect(manageButtons[0].disabled).toBe(true);
    expect(manageButtons[1].disabled).toBe(false);
    expect(manageButtons[2].disabled).toBe(true);
  });
});
