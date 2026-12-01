import { Routes } from '@angular/router';
import { InicioComponent } from './components/web/inicio-component/inicio-component';
import { ValorantComponent } from './components/web/valorant-component/valorant-component';
import { ValorantDetailComponent } from './components/web/valorant-detail-component/valorant-detail-component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    component: InicioComponent,
  },
  {
    path: 'valorant',
    component: ValorantComponent,
  },
  {
    path: 'valorant-detail/:id',
    component: ValorantDetailComponent,
  },
];
