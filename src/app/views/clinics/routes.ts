import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { title: 'Clinics' },
    children: [
      {
        path: '',
        loadComponent: () => import('./clinic-list/clinic-list.component').then(m => m.ClinicListComponent),
        pathMatch: 'full',
        data: { title: 'List' }
      },
      {
        path: 'view/:id',
        loadComponent: () => import('./clinic-view/clinic-view.component').then(m => m.ClinicViewComponent),
        data: { title: 'View' }
      },
      {
        path: 'add',
        loadComponent: () => import('./clinic-add/clinic-add.component').then(m => m.ClinicAddComponent),
        data: {
          title: 'Add'
        }
      }
    ]
  }
];
