
import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home.component';
import { LoginComponent } from './pages/login.component';
import { NewVisitComponent } from './pages/new-visit.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'nowa-wizyta',
    component: NewVisitComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
