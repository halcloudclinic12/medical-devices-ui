import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from "@angular/router";

import { ApiService } from './api.service';
import { HttpService } from './http.service';
import { SessionService } from "./session.service";
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService extends ApiService implements CanActivate {
  constructor(
    private router: Router,
    private httpService: HttpService,
    public override constants: ConstantsService,
    private sessionService: SessionService,
  ) {
    super(httpService, constants, sessionService);
    this.baseUrl = this.constants.ROUTES.API + this.constants.ROUTES.LOGIN;
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ) {
    let user = this.sessionService.getLoggedUser();
    if (user)
      return true;
    else
      this.router.navigateByUrl(this.constants.ROUTES.ADMIN);

    return false;
  }

  /*
   *  Check Login
   */
  checkLogin(data: any) {
    let requestObject = {
      REQUEST_DATA: data,
      API_URL: this.baseUrl,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.POST
    };

    return this.httpService.sendRequest(requestObject);
  }

  /**
  * Call http service for logout
  * @param data
  */
  logout() {
    let requestObject = {
      API_URL: this.constants.ROUTES.LOGOUT,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.POST
    };

    return this.httpService.sendRequest(requestObject);
  }
}

