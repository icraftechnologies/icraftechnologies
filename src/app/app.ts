import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { navigation, quickLinks, studyFields } from './site-data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly navigation = navigation;
  protected readonly quickLinks = quickLinks;
  protected readonly studyFields = studyFields;
  protected readonly openMenu = signal<string | null>(null);

  protected toggleMenu(path: string): void {
    this.openMenu.update((current) => (current === path ? null : path));
  }

  protected closeMenu(): void {
    this.openMenu.set(null);
  }
}
