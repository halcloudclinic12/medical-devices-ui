import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { HttpService } from './http.service';
import { SessionService } from './session.service';
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class PatientService extends ApiService {
  constructor(
    private httpService: HttpService,
    public override constants: ConstantsService,
    private sessionService: SessionService,
  ) {
    super(httpService, constants, sessionService);
    this.baseUrl = this.constants.ROUTES.API + this.constants.ROUTES.PATIENTS;
  }

  /**
   * Get recent patients
   */
  getRecentPatients(queryParams: string | null) {
    let url = this.baseUrl + '?page_number=1&page_size=' + this.constants.DEFAULT_PAGE_SIZE + '&sort_key=created_at&sort_direction=-1';
    if (queryParams) {
      url = this.baseUrl + '?' + queryParams
    }

    let requestObject = {
      API_URL: url,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    return this.httpService.sendRequest(requestObject);
  }
}
