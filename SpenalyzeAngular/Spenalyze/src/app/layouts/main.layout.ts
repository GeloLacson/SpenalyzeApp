import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { RouterModule } from '@angular/router';
import { AuthenticateService } from '../services/authentication/authenticate.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [RouterModule, MatToolbarModule, MatIconModule, MatButtonModule, MatSidenavModule, MatMenuModule],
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
