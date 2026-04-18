import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { title: 'Countries' },
    children: [
      {
        path: '',
        loadComponent: () => import('./country-list/country-list.component').then(m => m.CountryListComponent),
        pathMatch: 'full',
        data: { title: 'List' }
      },
      {
        path: 'view/:id',
        loadComponent: () => import('./country-view/country-view.component').then(m => m.CountryViewComponent),
        data: { title: 'View' }
      },
      {
        path: 'add',
        loadComponent: () => import('./country-add/country-add.component').then(m => m.CountryAddComponent),
        data: { title: 'Add' }
      }
    ]
  }
];
