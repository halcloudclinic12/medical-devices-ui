import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { HttpService } from './http.service';
import { SessionService } from './session.service';
import { Observable } from 'rxjs/internal/Observable';
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class TestService extends ApiService {
  constructor(
    private httpService: HttpService,
    public override constants: ConstantsService,
    private sessionService: SessionService,
  ) {
    super(httpService, constants, sessionService);
    this.baseUrl = this.constants.ROUTES.API + this.constants.ROUTES.TESTS;
  }

  /**
   * Get test timeline
   */
  getTestTimeline(filter: any, pageNumber: number = 1, pageSize: number = this.constants.DEFAULT_PAGE_SIZE) {
    let requestObject = {
      API_URL: this.baseUrl + '/timeline?page_number=' + pageNumber + '&page_size=' + pageSize + filter,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    return this.httpService.sendRequest(requestObject);
  }

  /**
   * Download test pdf
   */
  downloadPdf(testId: string, testType: string) {
    let filter: string = 'test_id=' + testId + '&test_type=' + testType;

    let requestObject = {
      API_URL: this.baseUrl + '/download-pdf?' + filter,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    return this.httpService.getFileRequest(requestObject); // Returns Observable<HttpResponse<Blob>>
  }

  /**
   * Send test pdf
   */
  sendPdf(testId: string, testType: string) {
    let filter: string = 'test_id=' + testId + '&test_type=' + testType;

    let requestObject = {
      API_URL: this.baseUrl + '/send-pdf?' + filter,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    return this.httpService.sendRequest(requestObject) as Observable<Blob>; // ✅ Explicitly cast response as Observable<Blob>
  }
}
