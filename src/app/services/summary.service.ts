import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class SummaryService {
  baseUrl: string = '';

  constructor(
    private httpService: HttpService,
    public constants: ConstantsService
  ) {
    this.baseUrl = this.constants.ROUTES.API + this.constants.ROUTES.SUMMARY;
  }

  /**
   * Get summary
   */
  loadSummary(filter: any = null) {
    let requestObject = {
      API_URL: this.baseUrl,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    if (filter) {
      requestObject.API_URL += '?' + filter;
    }

    return this.httpService.sendRequest(requestObject);
  }

  /**
   * Get summary data
   */
  loadDataSummary(query: any = null) {
    let url = this.baseUrl + '/data';
    if (query) {
      url += '?' + query;
    }

    let requestObject = {
      API_URL: url,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };
    return this.httpService.sendRequest(requestObject);
  }

  /**
   * Get patient summary for charts
   */
  loadPatientSummary(filter: any = null) {
    let requestObject = {
      API_URL: this.baseUrl + '/patients',
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    if (filter) {
      requestObject.API_URL += '?' + filter;
    }

    return this.httpService.sendRequest(requestObject);
  }

  /**
   * Get test summary for charts
   */
  loadTestSummary(filter: any = null) {
    let requestObject = {
      API_URL: this.baseUrl + '/tests',
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    if (filter) {
      requestObject.API_URL += '?' + filter;
    }

    return this.httpService.sendRequest(requestObject);
  }
}
