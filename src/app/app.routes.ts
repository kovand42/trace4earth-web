import { Routes } from '@angular/router';

// Route paths are identical to the current site, so existing links and bookmarks keep working.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', title: 'Trace4Earth – CO₂ on every invoice', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  { path: 'about', title: 'Trace4Earth – About', loadComponent: () => import('./pages/about/about').then((m) => m.About) },
  { path: 'insights', title: 'Trace4Earth – Insights', loadComponent: () => import('./pages/insights/insights').then((m) => m.Insights) },
  { path: 'solution-high-level', title: 'Trace4Earth – Solution overview', loadComponent: () => import('./pages/solution/solution').then((m) => m.Solution) },
  { path: 'models', title: 'Trace4Earth – Models behind our methods', loadComponent: () => import('./pages/models/models').then((m) => m.Models) },
  { path: 'ced-analysis', title: 'Trace4Earth – CED analysis', loadComponent: () => import('./pages/ced/ced').then((m) => m.Ced) },
  { path: 'existing-methods', title: 'Trace4Earth – How we relate to existing methods', loadComponent: () => import('./pages/methods/methods').then((m) => m.Methods) },
  { path: 'co2-substitution-factor', title: 'Trace4Earth – CO₂ substitution factor', loadComponent: () => import('./pages/substitution/substitution').then((m) => m.Substitution) },
  { path: 'privacy', title: 'Trace4Earth – Privacy Policy', data: { doc: 'privacy' }, loadComponent: () => import('./pages/legal/legal').then((m) => m.Legal) },
  { path: 'terms', title: 'Trace4Earth – Terms and Conditions', data: { doc: 'terms' }, loadComponent: () => import('./pages/legal/legal').then((m) => m.Legal) },
  { path: 'impressum', title: 'Trace4Earth – Impressum', data: { doc: 'impressum' }, loadComponent: () => import('./pages/legal/legal').then((m) => m.Legal) },
  { path: '**', redirectTo: 'home' },
];
