import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'ficha/otto',
    loadComponent: () =>
      import('./pages/character-sheet/character-sheet.page').then((m) => m.CharacterSheetPage),
  },
  {
    path: 'notas',
    loadComponent: () => import('./pages/notes/notes.page').then((m) => m.NotesPage),
  },
  {
    path: 'classe',
    loadComponent: () =>
      import('./pages/class-reference/class-reference.page').then((m) => m.ClassReferencePage),
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'ficha/otto',
    pathMatch: 'full',
  },
];
