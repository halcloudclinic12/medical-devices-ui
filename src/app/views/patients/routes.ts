import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { title: 'Patients' },
    children: [
      {
        path: '',
        loadComponent: () => import('./patient-list/patient-list.component').then(m => m.PatientListComponent),
        pathMatch: 'full',
        data: { title: 'List' }
      },
      {
        path: 'view/:id',
        loadComponent: () => import('./patient-view/patient-view.component').then(m => m.PatientViewComponent),
        data: { title: 'View' }
      }
    ]
  }
];
