import { Routes } from '@angular/router';
import { MainContent } from './main-content/main-content';
import { Imprint } from './imprint/imprint';

// Hier definieren wir Routen
export const routes: Routes = [
  { path: '', component: MainContent },
  { path: 'imprint', component: Imprint }, 
];
