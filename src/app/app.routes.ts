import { Routes } from '@angular/router';

import { PageComponent } from './page.component';
import { navigation } from './site-data';

const sectionRoutes = navigation
  .filter((item) => item.path !== '/' && !item.children?.length)
  .map((item) => ({
    path: item.path.replace(/^\//, ''),
    component: PageComponent,
    data: { pageType: 'section', pageLabel: item.label }
  }));

const groupRoutes = navigation
  .filter((item) => item.children?.length)
  .flatMap((item) => [
    {
      path: item.path.replace(/^\//, ''),
      component: PageComponent,
      data: { pageType: 'section', pageLabel: item.label }
    },
    ...(item.children ?? []).map((child) => ({
      path: child.path.replace(/^\//, ''),
      component: PageComponent,
      data: { pageType: 'subpage', pageLabel: child.label, pageParent: item.label }
    }))
  ]);

export const routes: Routes = [
  {
    path: '',
    component: PageComponent,
    data: { pageType: 'home' }
  },
  ...sectionRoutes,
  ...groupRoutes,
  {
    path: '**',
    redirectTo: ''
  }
];
