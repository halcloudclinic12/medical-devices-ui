import { Injectable } from '@angular/core';
import { ConstantsService } from './constants.service';

@Injectable({
  providedIn: 'root'
})
export class GenericService {
  constructor(public constants: ConstantsService) {
  }

  isCustomer(user: any) {
    return user && user.role && user.role.name === this.constants.USER_TYPES.CUSTOMER;
  }
}
