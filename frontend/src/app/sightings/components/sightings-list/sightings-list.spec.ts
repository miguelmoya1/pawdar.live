import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { SightingsList } from './sightings-list';

describe('SightingsList', () => {
  let component: SightingsList;
  let fixture: ComponentFixture<SightingsList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SightingsList, TranslateModule.forRoot()],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(SightingsList);
    component = fixture.componentInstance;

    // Set required inputs
    fixture.componentRef.setInput('sightings', []);
    fixture.componentRef.setInput('petId', '123');
    fixture.componentRef.setInput('isOwner', true);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
