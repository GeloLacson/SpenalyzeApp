import { Routes } from '@angular/router';
import { LoginComponent } from  './components/account/login/login.component'
import { MainLayoutComponent } from './layouts/main.layout'
import { authChecker } from './services/authentication/auth.checker';
import { PlannerComponent } from './components/core/planner/planner';
import { IncomeComponent } from './components/core/income/income';
import { SettingsComponent } from './components/account/settings/settings.component';

export const routes: Routes = [
    {path: 'login', component: LoginComponent},
    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [authChecker],
        children: [
           { path: 'planner', component: PlannerComponent },
           { path: 'income', component: IncomeComponent },
           { path: 'settings', component: SettingsComponent },
           { path: '', redirectTo: 'income', pathMatch: 'full' },
        ]
      },
];
