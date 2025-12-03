import { Component } from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';

@Component({
  selector: 'pawdar-loading',
  imports: [MatProgressBar],
  template: ` <mat-progress-bar mode="indeterminate" /> `,
})
export class Loading {}
