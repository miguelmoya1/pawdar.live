import { TOOLBAR_SERVICE } from '@/core/services';
import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'pawdar-admin',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatListModule,
    MatIconModule,
    MatSidenavModule,
  ],
  template: `
    <mat-sidenav-container class="h-full overflow-hidden">
      <mat-sidenav mode="side" opened class="w-64 p-4">
        <h2 class="text-xl font-bold mb-6 px-4">Admin Panel</h2>
        <mat-nav-list>
          <a mat-list-item routerLink="dashboard" routerLinkActive="bg-primary/10">
            <mat-icon matListItemIcon>dashboard</mat-icon>
            <span matListItemTitle>Dashboard</span>
          </a>
          <a mat-list-item routerLink="reports" routerLinkActive="bg-primary/10">
            <mat-icon matListItemIcon>report</mat-icon>
            <span matListItemTitle>Reports</span>
          </a>
          <a mat-list-item routerLink="users" routerLinkActive="bg-primary/10">
            <mat-icon matListItemIcon>people</mat-icon>
            <span matListItemTitle>Users</span>
          </a>
          <a mat-list-item routerLink="pets" routerLinkActive="bg-primary/10">
            <mat-icon matListItemIcon>pets</mat-icon>
            <span matListItemTitle>Pets</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content class="p-6 overflow-auto">
        <router-outlet />
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  host: {
    class: 'block',
    style: 'height: calc(100vh - var(--mat-toolbar-standard-height, 64px)); overflow: hidden;',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Admin {
  readonly #toolbar = inject(TOOLBAR_SERVICE);

  constructor() {
    effect((cleanup) => {
      this.#toolbar.title.set('Admin');
      this.#toolbar.showBackButton.set(true);
      this.#toolbar.backNavigation.set(['/']);
      this.#toolbar.showNotificationButton.set(false);
      this.#toolbar.showProfileButton.set(false);
      this.#toolbar.showAdminButton.set(false);

      cleanup(() => {
        this.#toolbar.reset();
      });
    });
  }
}
