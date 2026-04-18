import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import {
  RowComponent, ColComponent, TextColorDirective, CardComponent,
  CardHeaderComponent, CardBodyComponent, TableDirective, ButtonDirective,
  ModalComponent, ModalHeaderComponent, ModalTitleDirective,
  ModalBodyComponent, ModalFooterComponent
} from '@coreui/angular';

import { SessionService } from '../../../services/session.service';
import { CustomerService } from '../../../services/customer.service';
import { ConstantsService } from '../../../services/constants.service';
import { IconInitDirective } from '../../../directives/icon-init.directive';

@Component({
  selector: 'customer-list',
  standalone: true,
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.scss',
  imports: [
    CommonModule, RouterModule, FormsModule, RowComponent, ColComponent,
    TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, IconDirective, ButtonDirective, IconInitDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class CustomerListComponent implements OnInit {
  customers: any[] = [];
  filteredCustomers: any[] = [];
  paginatedCustomers: any[] = [];

  // Pagination
  pageSize: number = 100;
  totalPages: number = 0;
  currentPage: number = 1;
  totalCustomers: number = 0;

  // Sorting
  sortDirection: 'asc' | 'desc' = 'asc';

  // Expose Math to template
  Math = Math;

  // Modal properties
  modalBody: string = '';
  modalTitle: string = '';
  sortColumn: string = '';
  searchQuery: string = '';
  isActive: boolean = true;
  customerToDelete: any = null;
  customerToActivate: any = null;
  customersFound: boolean = false;
  isModalVisible: boolean = false;
  isConfirmModalVisible: boolean = false;
  isConfirmActivateModalVisible: boolean = false;

  constructor(
    private router: Router,
    public constants: ConstantsService,
    private sessionService: SessionService,
    private customerService: CustomerService
  ) {
  }

  ngOnInit() {
    this.loadCustomers();
  }

  loadCustomers() {
    this.customersFound = false;
    let filter: string = 'page_number=1&page_size=100&is_active=' + this.isActive;

    this.customerService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.customers = response.data.records;
        this.totalCustomers = response.data.total;

        this.customersFound = true;

        this.setupCustomerData();
      }
    });
  }

  setupCustomerData() {
    this.customers.forEach((customer) => {
      customer.name = customer.first_name + (customer.last_name ? ' ' + customer.last_name : '');
    });
    this.filterCustomers();
  }

  filterCustomers() {
    if (!this.searchQuery.trim()) {
      this.filteredCustomers = [...this.customers];
    } else {
      const query = this.searchQuery.toLowerCase();
      this.filteredCustomers = this.customers.filter(customer =>
        customer.name?.toLowerCase().includes(query) ||
        customer.email?.toLowerCase().includes(query) ||
        customer.mobile?.toLowerCase().includes(query)
      );
    }
    this.currentPage = 1; // Reset to first page on filter
    this.updatePagination();
  }

  onSearchChange() {
    this.filterCustomers();
  }

  updatePagination() {
    this.totalPages = Math.ceil(this.filteredCustomers.length / this.pageSize);
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedCustomers = this.filteredCustomers.slice(startIndex, endIndex);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(this.totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }

  sortBy(column: string) {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }

    this.filteredCustomers.sort((a, b) => {
      let valueA = a[column];
      let valueB = b[column];

      // Handle null/undefined values
      if (valueA == null) valueA = '';
      if (valueB == null) valueB = '';

      // Convert to lowercase for string comparison
      if (typeof valueA === 'string') valueA = valueA.toLowerCase();
      if (typeof valueB === 'string') valueB = valueB.toLowerCase();

      if (valueA < valueB) {
        return this.sortDirection === 'asc' ? -1 : 1;
      }
      if (valueA > valueB) {
        return this.sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });

    this.updatePagination();
  }

  addCustomer() {
    this.router.navigate([this.constants.NAVIGATE.CUSTOMER_ADD]);
  }

  showClinics(customer: any) {
    this.sessionService.setCustomer(customer);
    this.router.navigate([this.constants.NAVIGATE.CLINICS]);
  }

  confirmDelete(customer: any) {
    this.customerToDelete = customer;
    this.isConfirmModalVisible = true;
  }

  deleteCustomer() {
    if (this.customerToDelete && this.customerToDelete._id) {
      this.customerService.remove(this.customerToDelete._id).subscribe(
        (response: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'Customer deleted successfully!';
          this.isModalVisible = true;
          this.loadCustomers(); // Reload the list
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
    this.customerToDelete = null;
    this.isConfirmModalVisible = false;
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }

  handleConfirmModalToggle(event: boolean) {
    this.isConfirmModalVisible = event;
  }

  confirmActivate(customer: any) {
    this.customerToActivate = customer;
    this.isConfirmActivateModalVisible = true;
  }

  activateCustomer() {
    if (this.customerToActivate && this.customerToActivate._id) {
      this.customerService.update(this.customerToActivate._id, { is_active: true }).subscribe(
        (response: any) => {
          this.isConfirmActivateModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'Customer activated successfully!';
          this.isModalVisible = true;
          this.loadCustomers(); // Reload the list
        },
        (error: any) => {
          this.isConfirmActivateModalVisible = false;
          this.modalTitle = 'Error';
          this.modalBody = error?.error?.message || 'Failed to activate customer.';
          this.isModalVisible = true;
        }
      );
    }
  }

  cancelActivate() {
    this.customerToActivate = null;
    this.isConfirmActivateModalVisible = false;
  }

  handleConfirmActivateModalToggle(event: boolean) {
    this.isConfirmActivateModalVisible = event;
  }
}
