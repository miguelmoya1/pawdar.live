import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CooldownButton } from '../../../../../../components';

@Component({
  selector: 'app-search-here-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule, CooldownButton],
  host: {
    class: 'block p-3 flex items-center justify-center gap-3',
  },
  template: `
    <app-cooldown-button
      matButtonAppearance="tonal"
      [idleLabelKey]="'PETS.SEARCH_HERE'"
      [cooldownLabelKey]="'PETS.SEARCH_IN'"
      [seconds]="5"
      (action)="search.emit()"
    />
  `,
})
export class SearchHereBarComponent {
  public readonly search = output<void>();
}
