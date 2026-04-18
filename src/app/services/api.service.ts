import { Injectable } from '@angular/core';

import { HttpService } from './http.service';
import { SessionService } from './session.service';
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  baseUrl: string = '';

  constructor(
    private httpServ: HttpService,
    public constants: ConstantsService,
    private sessionServ: SessionService
  ) {
    this.httpServ = httpServ;
    this.sessionServ = sessionServ;
  };

  /**
   * Prepares request object for add product and send it to http service
   *
   * @param data
   */
  save(data: any) {
    let user = this.sessionServ.getLoggedUser();

    data.created_by = user.id;

    let requestObject = {
      REQUEST_DATA: data,
      API_URL: this.baseUrl,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.POST
    };

    return this.httpServ.sendRequest(requestObject);
  }

  /**
   * Prepares request object to update product and send it to http service
   * @param data
   */
  update(id: string, data: any) {
    let user = this.sessionServ.getLoggedUser();

    data.updated_by = user.id;
    data.updated_at = new Date();

    let requestObject = {
      REQUEST_DATA: data,
      API_URL: this.baseUrl + '/' + id,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.PUT
    };

    return this.httpServ.sendRequest(requestObject);
  }

  /**
   * Find records
   *
   */
  records(queryParams: string | null) {
    let url = this.baseUrl;
    if (queryParams) {
      url = this.baseUrl + '?' + queryParams
    }

    let requestObject = {
      API_URL: url,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    return this.httpServ.sendRequest(requestObject);
  }

  /**
   * Read a single record
   * @param data
   */
  find(_id: string | null) {
    let requestObject = {
      API_URL: this.baseUrl + '/' + _id,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.GET
    };

    return this.httpServ.sendRequest(requestObject);
  }

  /**
   * Prepares request object to delete product and send it to http service
   *
   * @param data
   */
  remove(id: number | string) {
    let user = this.sessionServ.getLoggedUser();

    let data = {
      deleted_by: user.id,
      deleted_at: new Date()
    }

    let requestObject = {
      REQUEST_DATA: data,
      API_URL: this.baseUrl + '/' + id,
      REQUEST_METHOD: this.constants.REQUEST_METHODS.DELETE
    };

    return this.httpServ.sendRequest(requestObject);
  }
}
