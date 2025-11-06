import { Component } from '@angular/core';
import { MaterialModule } from '../../../libraries/material.module';
import { BaseComponent } from '../../base/base.component';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  imports: [MaterialModule, RouterModule],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss'
})
export class WelcomeComponent extends BaseComponent {
  constructor() {
    super();
  }
}
