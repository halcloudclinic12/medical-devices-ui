import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { title: 'Customers' },
    children: [
      {
        path: '',
        loadComponent: () => import('./customer-list/customer-list.component').then(m => m.CustomerListComponent),
        pathMatch: 'full',
        data: { title: 'List' }
      },
      {
        path: 'view/:id',
        loadComponent: () => import('./customer-view/customer-view.component').then(m => m.CustomerViewComponent),
        data: { title: 'View' }
      },
      {
        path: 'add',
        loadComponent: () => import('./customer-add/customer-add.component').then(m => m.CustomerAddComponent),
        data: { title: 'Add' }
      }
    ]
  }
];
