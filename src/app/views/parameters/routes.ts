import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Parameters'
    },
    children: [
      {
        path: '',
        loadComponent: () => import('./parameter-list/parameter-list.component').then(m => m.ParameterListComponent)
      },
      {
        path: 'view/:id',
        loadComponent: () => import('./parameter-view/parameter-view.component').then(m => m.ParameterViewComponent),
        data: {
          title: 'View'
        }
      },
      {
        path: 'add',
        loadComponent: () => import('./parameter-add/parameter-add.component').then(m => m.ParameterAddComponent),
        data: {
          title: 'Add'
        }
      }
    ]
  }
];
