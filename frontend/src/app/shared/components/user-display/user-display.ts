import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-user-display',
  imports: [TranslatePipe],
  templateUrl: './user-display.html',
  host: {
    class: 'block',
  },
})
export class UserDisplay {
  public readonly user = input.required<{ name: string; image: string | null; id?: string }>();
  public readonly label = input<string>();
}
