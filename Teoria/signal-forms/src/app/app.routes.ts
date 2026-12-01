import { Routes } from '@angular/router';
import { Teoria } from './components/clase/teoria/teoria';
import { NewsletterComponent } from './components/web/newsletter-component/newsletter-component';
import { Teoria19 } from './components/clase/teoria19/teoria19';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'teoria',
    pathMatch: 'full',
  },
  {
    path: 'teoria',
    component: Teoria,
  },
  {
    path: 'teoria19',
    component: Teoria19,
  },
  {
    path: 'news-letter',
    component: NewsletterComponent,
  },
];
