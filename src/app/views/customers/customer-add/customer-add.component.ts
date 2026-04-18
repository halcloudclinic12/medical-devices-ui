import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import {
  ColComponent, TextColorDirective, CardComponent, CardHeaderComponent,
  CardBodyComponent, FormDirective, FormLabelDirective, FormControlDirective,
  ButtonDirective, RowComponent, ModalBodyComponent, ModalComponent, ModalFooterComponent,
  ModalHeaderComponent, ModalTitleDirective
} from '@coreui/angular';

import { CustomerService } from '../../../services/customer.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'app-customer-add',
  standalone: true,
  templateUrl: './customer-add.component.html',
  styleUrl: './customer-add.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class CustomerAddComponent implements OnInit {
  _id: any;
  customer: any = {};

  modalBody: string = '';
  modalTitle: string = '';

  isModalVisible: boolean = false;

  originalCustomer: any = {}; // ✅ Store original values

  constructor(
    private router: Router,
    public constants: ConstantsService,
    private customerService: CustomerService,
  ) {
  }

  ngOnInit(): void {
  }

  saveCustomer() {
    const saveData = {
      is_customer: true,
      email: this.customer.email,
      mobile: this.customer.mobile,
      last_name: this.customer.last_name,
      first_name: this.customer.first_name,
    };

    this.customerService.save(saveData).subscribe((response: any) => {
      this.customer = {};
      this.isModalVisible = true;
      this.modalTitle = 'Success';
      this.modalBody = 'Customer added successfully!';
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to add customer.';
      this.isModalVisible = true;
    });
  }

  showCustomers() {
    this.router.navigate([this.constants.NAVIGATE.CUSTOMERS]);
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }
}
