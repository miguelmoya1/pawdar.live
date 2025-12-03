import { Component, input } from '@angular/core';

@Component({
  selector: 'pawdar-user-display',
  templateUrl: './user-display.html',
  host: {
    class: 'block',
  },
})
export class UserDisplay {
  public readonly user = input.required<{ name: string; image: string | null; id?: string }>();
  public readonly label = input<string>();
}
