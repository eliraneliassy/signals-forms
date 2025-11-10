import { Routes } from '@angular/router';

export const routes: Routes = [
  {path: 'login',
  loadComponent: () => import('./login/login')
    .then(c => c.Login)},

  {path:'review',
    loadComponent: () => import('./review/review')
      .then(c => c.Review)},


];
