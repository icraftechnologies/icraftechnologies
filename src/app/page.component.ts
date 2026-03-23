import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {
  galleryImages,
  highlights,
  introCards,
  navigation,
  pageContentByPath,
  services,
  slides,
  videos
} from './site-data';

@Component({
  selector: 'app-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page.component.html',
  styleUrl: './page.component.css'
})
export class PageComponent {
  private readonly route = inject(ActivatedRoute);

  protected readonly slides = slides;
  protected readonly introCards = introCards;
  protected readonly highlights = highlights;
  protected readonly services = services;
  protected readonly videos = videos;
  protected readonly galleryImages = galleryImages;
  protected readonly aboutCards = pageContentByPath['/about']?.cards ?? [];

  protected readonly routePath = computed(() => {
    const path = this.route.snapshot.routeConfig?.path ?? '';
    return path ? `/${path}` : '/';
  });

  protected readonly isHome = computed(() => this.routePath() === '/');
  protected readonly page = computed(() => pageContentByPath[this.routePath()]);

  protected readonly childPages = computed(() => {
    const currentPath = this.routePath();
    return navigation.find((item) => item.path === currentPath)?.children ?? [];
  });

  protected readonly relatedLinks = computed(() => {
    const currentPath = this.routePath();
    const topLevel = navigation.find((item) => item.path === currentPath);

    if (topLevel?.children?.length) {
      return navigation.filter((item) => item.path !== currentPath && item.path !== '/').slice(0, 3);
    }

    const parent = navigation.find((item) => item.children?.some((child) => child.path === currentPath));
    if (parent) {
      return parent.children?.filter((child) => child.path !== currentPath) ?? [];
    }

    return navigation.filter((item) => item.path !== currentPath && item.path !== '/').slice(0, 3);
  });
}
