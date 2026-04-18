import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { HttpService } from './http.service';
import { SessionService } from './session.service';
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class LipidTestService extends ApiService {
  constructor(
    private httpService: HttpService,
    public override constants: ConstantsService,
    private sessionService: SessionService,
  ) {
    super(httpService, constants, sessionService);
    this.baseUrl = this.constants.ROUTES.API + this.constants.ROUTES.LIPID_TEST;
  }
}
