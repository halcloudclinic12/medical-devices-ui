import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IconDirective } from '@coreui/icons-angular';
import { ContainerComponent, RowComponent, ColComponent, CardGroupComponent, TextColorDirective, CardComponent, CardBodyComponent, FormDirective, InputGroupComponent, InputGroupTextDirective, FormControlDirective, ButtonDirective } from '@coreui/angular';

import { AuthService } from '../../../services/auth.service';
import { SessionService } from '../../../services/session.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [
    ContainerComponent, RowComponent, ColComponent, CardGroupComponent, TextColorDirective,
    CardComponent, CardBodyComponent, FormDirective, InputGroupComponent,
    InputGroupTextDirective, IconDirective, FormControlDirective, ButtonDirective,
    NgStyle, FormsModule
  ]
})
export class LoginComponent {
  data: any = {};
  message: string = '';
  formSubmitted: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    public constants: ConstantsService,
    private sessionService: SessionService
  ) { }

  checkLogin() {
    this.message = '';
    this.formSubmitted = true;

    let data = {
      username: this.data.username,
      password: this.data.password,
    };

    this.authService.checkLogin(data).subscribe((response: any) => {
      if (response.data.valid) {
        const expiryTime: number = Date.now() + (this.constants.TOKEN_EXPIRE_IN * 1000);
        this.sessionService.setExpiryTime(expiryTime.toString());
        this.sessionService.setToken(response.data.token);
        this.sessionService.setRefreshToken(response.data.refresh_token);

        /* Set data for logger user */
        this.sessionService.setLoggedUser(response.data.user);

        this.router.navigate(['/dashboard']);
      } else {
        this.message = response.data.message;
      }
    });
  }
}
