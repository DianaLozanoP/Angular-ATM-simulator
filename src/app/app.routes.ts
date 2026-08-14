import { Routes } from '@angular/router';
import { AccessPageComponent } from './access-page/access-page.component';
import { CheckingAccountComponent } from './checking-account/checking-account.component';
import { SavingsAccountComponent } from './savings-account/savings-account.component';
import { MainMenuComponent } from './main-menu/main-menu.component';

export const routes: Routes = [
    {
    path: 'access',
    component: AccessPageComponent
  },
  {
    path: 'checking-account',
    component: CheckingAccountComponent
  },
  {
    path: 'savings-account',
    component: SavingsAccountComponent
  },
  {
    path: 'main-menu',
    component: MainMenuComponent
  },
  {
    path: '',
    redirectTo: 'access',
    pathMatch: 'full'
  }
];
