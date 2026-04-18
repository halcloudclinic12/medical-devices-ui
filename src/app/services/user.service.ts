import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { HttpService } from './http.service';
import { SessionService } from './session.service';
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class UserService extends ApiService {
  constructor(
    private httpService: HttpService,
    public override constants: ConstantsService,
    private sessionService: SessionService,
  ) {
    super(httpService, constants, sessionService);
    this.baseUrl = this.constants.ROUTES.API + this.constants.ROUTES.USERS;
  }

  /**
   * Get customers
   */
  getCustomers() {
    let requestObject = {
      API_URL: this.baseUrl + '?user_type=' + this.constants.USER_TYPES.CUSTOMER,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    return this.httpService.sendRequest(requestObject);
  }
}
