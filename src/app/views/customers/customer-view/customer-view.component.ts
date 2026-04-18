import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconDirective } from '@coreui/icons-angular';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  ColComponent, TextColorDirective, CardComponent, CardHeaderComponent,
  CardBodyComponent, FormDirective, FormLabelDirective, FormControlDirective,
  ButtonDirective, RowComponent, ModalBodyComponent, ModalComponent, ModalFooterComponent,
  ModalHeaderComponent, ModalTitleDirective
} from '@coreui/angular';

import { CustomerService } from '../../../services/customer.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'app-customer-view',
  standalone: true,
  templateUrl: './customer-view.component.html',
  styleUrl: './customer-view.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class CustomerViewComponent {
  _id: any;
  customer: any = {};
  modalBody: string = '';
  modalTitle: string = '';
  isModalVisible: boolean = false;
  isConfirmModalVisible: boolean = false;
  isEditing = false; // ✅ Track edit mode
  originalCustomer: any = {}; // ✅ Store original values

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public constants: ConstantsService,
    private customerService: CustomerService
  ) {
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this._id = params.get('id');
      this.loadCustomer();
    });
  }

  loadCustomer() {
    if (this._id) {
      this.customerService.find(this._id).subscribe((response: any) => {
        if (response && response.data) {
          this.customer = response.data;

          this.customer.date_of_birth = this.customer.date_of_birth
            ? new Date(this.customer.date_of_birth).toISOString().split('T')[0]
            : '';

          // Save original values for canceling
          this.originalCustomer = { ...this.customer };
        }
      });
    }
  }

  updateCustomer() {
    if (!this.customer._id) {
      return;
    }

    const updateData = {
      first_name: this.customer.first_name,
      last_name: this.customer.last_name,
      mobile: this.customer.mobile,
      email: this.customer.email,
      gender: this.customer.gender,
      date_of_birth: this.customer.date_of_birth
    };

    this.customerService.update(this.customer._id, updateData).subscribe((response: any) => {
      if (response && response.data && response.data.success === false) {
        this.modalTitle = 'Error';
        this.modalBody = response.data.message || 'Duplicate entry found.';
        this.isModalVisible = true;
      } else {
        this.isEditing = false;
        this.isModalVisible = true;
        this.modalTitle = 'Success';
        this.modalBody = 'Customer updated successfully!';
      }
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = error?.error?.message || 'Failed to update customer.';
      this.isModalVisible = true;
    });
  }

  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.customer = { ...this.originalCustomer }; // Restore original values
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

  confirmDelete() {
    this.isConfirmModalVisible = true;
  }

  deleteCustomer() {
    if (this.customer._id) {
      this.customerService.remove(this.customer._id).subscribe(
        (response: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'Customer deleted successfully!';
          this.isModalVisible = true;
          // Navigate back to list after a short delay
          setTimeout(() => {
            this.showCustomers();
          }, 1500);
        },
        (error: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Error';
          this.modalBody = error?.error?.message || 'Failed to delete customer.';
          this.isModalVisible = true;
        }
      );
    }
  }

  cancelDelete() {
    this.isConfirmModalVisible = false;
  }

  handleConfirmModalToggle(event: boolean) {
    this.isConfirmModalVisible = event;
  }
}
