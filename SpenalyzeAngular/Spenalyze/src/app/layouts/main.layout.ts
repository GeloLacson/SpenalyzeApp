import { Component, inject } from '@angular/core';
import { MaterialModule } from '../libraries/material.module';
import { RouterModule } from '@angular/router';
import { AuthenticateService } from '../services/authentication/authenticate.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [RouterModule, MaterialModule],
  templateUrl: './main.layout.html',
  styleUrls: ['./main.layout.scss']
})
export class MainLayoutComponent {
    authService = inject(AuthenticateService);
    router = inject(Router);

    public onLogout() : void {
      this.authService.Logout();
      this.router.navigate(['/login']);

    }
}
