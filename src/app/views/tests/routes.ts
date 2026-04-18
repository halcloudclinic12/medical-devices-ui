import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { title: 'Tests' },
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./test-list/test-list.component').then(m => m.TestListComponent),
        data: { title: 'List' },
      },
      {
        path: 'view/:id',
        loadComponent: () => import('./test-view/test-view.component').then(m => m.TestViewComponent),
        data: {
          title: 'View'
        }
      },
      {
        path: 'timeline/:patientId',
        loadComponent: () => import('./test-patient-timeline/test-patient-timeline.component').then(m => m.TestPatientTimelineComponent),
        data: {
          title: 'Timeline'
        }
      }
    ]
  }
];
