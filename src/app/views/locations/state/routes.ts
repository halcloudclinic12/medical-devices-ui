import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { title: 'States' },
    children: [
      {
        path: '',
        loadComponent: () => import('./state-list/state-list.component').then(m => m.StateListComponent),
        pathMatch: 'full',
        data: { title: 'List' }
      },
      {
        path: 'view/:id',
        loadComponent: () => import('./state-view/state-view.component').then(m => m.StateViewComponent),
        data: { title: 'View' }
      },
      {
        path: 'add',
        loadComponent: () => import('./state-add/state-add.component').then(m => m.StateAddComponent),
        data: { title: 'Add' }
      }
    ]
  }
];
