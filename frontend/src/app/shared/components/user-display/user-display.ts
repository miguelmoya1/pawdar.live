import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user-display',
  templateUrl: './user-display.html',
  host: {
    class: 'block',
  },
})
export class UserDisplay {
  public readonly user = input.required<{ name: string; image: string | null; id?: string }>();
  public readonly label = input<string>();
}
