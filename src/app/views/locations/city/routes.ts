import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { title: 'Cities' },
    children: [
      {
        path: '',
        loadComponent: () => import('./city-list/city-list.component').then(m => m.CityListComponent),
        pathMatch: 'full',
        data: { title: 'List' }
      },
      {
        path: 'view/:id',
        loadComponent: () => import('./city-view/city-view.component').then(m => m.CityViewComponent),
        data: { title: 'View' }
      },
      {
        path: 'add',
        loadComponent: () => import('./city-add/city-add.component').then(m => m.CityAddComponent),
        data: { title: 'Add' }
      }
    ]
  }
];
