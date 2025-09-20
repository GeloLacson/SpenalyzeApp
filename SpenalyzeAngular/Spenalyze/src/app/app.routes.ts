import { Routes } from '@angular/router';
import { LoginComponent } from  './components/account/login/login.component'
import { MainLayoutComponent } from './layouts/main.layout'
import { authChecker } from './services/authentication/auth.checker';
import { PlannerComponent } from './components/core/planner/planner.component';
import { IncomeComponent } from './components/core/income/income.component';
import { SettingsComponent } from './components/account/settings/settings.component';

export const routes: Routes = [
    {path: 'login', component: LoginComponent},
    {
        path: '',
        component: MainLayoutComponent,
        children: [
           { path: 'planner', component: PlannerComponent, canActivate: [authChecker] },
           { path: 'income', component: IncomeComponent, canActivate: [authChecker] },
           { path: 'settings', component: SettingsComponent, canActivate: [authChecker] },
           { path: '', redirectTo: 'income', pathMatch: 'full' },
        ]
      },
];
