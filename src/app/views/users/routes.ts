import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { title: 'Users' },
    children: [
      {
        path: '',
        loadComponent: () => import('./user-list/user-list.component').then(m => m.UserListComponent),
        pathMatch: 'full',
        data: { title: 'List' },
      },
      {
        path: 'view/:id',
        loadComponent: () => import('./user-view/user-view.component').then(m => m.UserViewComponent),
        data: { title: 'View' }
      },
      {
        path: 'add',
        loadComponent: () => import('./user-add/user-add.component').then(m => m.UserAddComponent),
        data: { title: 'Add' }
      },
      {
        path: 'roles',
        loadComponent: () => import('./role-list/role-list.component').then(m => m.RoleListComponent),
        data: { title: 'Roles' },
        pathMatch: 'full'
      },
      {
        path: 'roles/view/:id',
        loadComponent: () => import('./role-view/role-view.component').then(m => m.RoleViewComponent),
        data: { title: 'Role Detail' }
      }
    ]
  }
];
