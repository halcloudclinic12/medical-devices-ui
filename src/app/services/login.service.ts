import { Injectable } from '@angular/core';

import { HttpService } from './http.service';
import { ConstantsService } from './constants.service';

@Injectable()
export class LoginService {
  constructor(
    private httpServ: HttpService,
    public constants: ConstantsService
  ) {
    this.httpServ = httpServ;
  }

  /**
   * Prepares request object for login and send it to http service
   * @param data
   */
  login(data: any) {
    let requestObject = {
      REQUEST_DATA: data,
      API_URL: this.constants.ROUTES.LOGIN,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.POST
    };

    return this.httpServ.sendRequest(requestObject);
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

    return this.httpServ.sendRequest(requestObject);
  }
}
