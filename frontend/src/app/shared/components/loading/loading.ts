import { Component } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'pawdar-loading',
  imports: [MatProgressSpinner],
  template: ` <mat-spinner /> `,
})
export class Loading {}
