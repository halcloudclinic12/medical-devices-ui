import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpRequest } from '@angular/common/http';

import { SessionService } from './session.service';
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  constructor(
    private httpClient: HttpClient,
    public constants: ConstantsService,
    private sessionService: SessionService,
  ) { }

  sendRequest(requestData: any) {
    let httpOptions = {};

    let user = this.sessionService.getLoggedUser();

    /* All data is related to customer_id which is returned on login */
    if (user) {
      let requestHeaders: any = {
        loggeduserid: user._id,
        'Content-Type': 'application/json'
      };

      httpOptions = {
        withCredentials: false,
        headers: new HttpHeaders(requestHeaders)
      };
    } else {
      httpOptions = {
        withCredentials: false,
        headers: new HttpHeaders({ 'Content-Type': 'application/json' })
      };
    }

    let url: string = this.constants.SERVER_ROOT_URL + requestData.API_URL;

    if (requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.GET) {
      return this.httpClient.get(url, httpOptions);
    } else if (requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.POST) {
      return this.httpClient.post(url, requestData.REQUEST_DATA, httpOptions);
    } else if (requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.PUT) {
      return this.httpClient.put(url, requestData.REQUEST_DATA, httpOptions);
    } else if (requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.DELETE) {
      return this.httpClient.delete(url, httpOptions);
    } else {
      return new Observable(observer => {
        observer.next(null);
        observer.complete();
      });
    }
  }

  sendTextRequest(requestData: any) {
    let url = this.constants.SERVER_ROOT_URL + requestData.API_URL;

    let httpOptions = {
      withCredentials: false,
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      responseType: 'text' as 'json' // Tell HttpClient to expect a text response
    };

    if (requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.GET) {
      return this.httpClient.get(url, httpOptions);
    } else if (requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.POST) {
      return this.httpClient.post(url, requestData.BODY, httpOptions);
    } else if (requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.PUT) {
      return this.httpClient.put(url, requestData.BODY, httpOptions);
    } else if (requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.DELETE) {
      return this.httpClient.delete(url, httpOptions);
    } else {
      return new Observable(observer => {
        observer.next(null);
        observer.complete();
      });
    }
  }

  getFileRequest(requestData: any) {
    let httpOptions: any = {
      withCredentials: false,
      responseType: 'blob' as 'json', // ✅ Set responseType to blob for binary data
      observe: 'response', // ✅ Get full response with headers
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    };

    let url = this.constants.SERVER_ROOT_URL + requestData.API_URL;

    let token = this.sessionService.getToken();
    let user = this.sessionService.getLoggedUser();

    /* All data is related to customer_id which is returned on login */
    if (token) {
      httpOptions.headers = httpOptions.headers.set('authtoken', token);
      if (user?.id) {
        httpOptions.headers = httpOptions.headers.set('loggeduserid', user.id.toString());
      }
    }

    if (requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.GET) {
      return this.httpClient.get(url, httpOptions);
    } else {
      return new Observable(observer => { // ✅ Ensure it never returns null
        observer.error(new Error('Invalid request method'));
      });
    }
  }

  sendFileRequest(requestData: any) {
    let url = this.constants.SERVER_ROOT_URL + requestData.API_URL;

    const formData: FormData = new FormData();
    formData.append('file', requestData.FILE);
    formData.append('data', JSON.stringify(requestData.BODY));

    const request = new HttpRequest(requestData.REQUEST_METHOD, url, formData, {
      responseType: 'blob'
    });

    return this.httpClient.request(request);
  }

  // returns true if save or update call
  isDataUpdateOperation(requestData: any) {
    return requestData.BODY &&
      (
        requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.POST ||
        requestData.REQUEST_METHOD == this.constants.REQUEST_METHODS.PUT
      );
  }

  sanitizeRequest(requestData: any) {
    return requestData;
  }
}
