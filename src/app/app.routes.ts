import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/pos/pages/pos-dashboard/pos-dashboard.component').then(
        (m) => m.PosDashboardComponent
      )
  }
];
