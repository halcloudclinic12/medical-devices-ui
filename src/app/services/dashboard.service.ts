import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { HttpService } from './http.service';
import { SessionService } from './session.service';
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class DashboardService extends ApiService {

  constructor(
    private httpService: HttpService,
    public override constants: ConstantsService,
    private sessionService: SessionService,
  ) {
    super(httpService, constants, sessionService);
    this.baseUrl = this.constants.ROUTES.SUMMARY;
  }

  /**
     * Prepares request object to get statistics
     */
  statistics(filter: any) {
    let requestObject = {
      REQUEST_DATA: filter,
      API_URL: this.baseUrl,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.POST
    };

    return this.httpService.sendRequest(requestObject);
  }
}
