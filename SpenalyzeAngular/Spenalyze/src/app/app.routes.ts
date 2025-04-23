import { Routes } from '@angular/router';
import { LoginComponent } from  './components/account/login/login.component'
import { MainLayoutComponent } from './layouts/main.layout'
import { authChecker } from './services/authentication/auth.checker';
import { PlannerComponent } from './components/core/planner/planner';

export const routes: Routes = [
    {path: 'login', component: LoginComponent},
    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [authChecker],
        children: [
           { path: 'planner', component: PlannerComponent },
           { path: '', redirectTo: 'planner', pathMatch: 'full' },
        ]
      },
];
