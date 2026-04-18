import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import {
  RowComponent, ColComponent, TextColorDirective, CardComponent,
  CardHeaderComponent, CardBodyComponent, TableDirective, ButtonDirective,
  ModalComponent, ModalHeaderComponent, ModalTitleDirective, ModalBodyComponent, ModalFooterComponent
} from '@coreui/angular';

import { CountryService } from '../../../../services/country.service';
import { ConstantsService } from '../../../../services/constants.service';

@Component({
  selector: 'country-list',
  standalone: true,
  templateUrl: './country-list.component.html',
  styleUrl: './country-list.component.scss',
  imports: [
    CommonModule, RouterModule, FormsModule, RowComponent, ColComponent,
    TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, IconDirective, ButtonDirective, ModalComponent,
    ModalHeaderComponent, ModalTitleDirective, ModalBodyComponent, ModalFooterComponent
  ]
})
export class CountryListComponent implements OnInit {
  countries: any[] = [];
  totalCountries: number = 0;

  isActive: boolean = true;
  countriesFound: boolean = false;

  // Modal properties
  modalBody: string = '';
  modalTitle: string = '';
  countryToDelete: any = null;
  countryToActivate: any = null;
  isModalVisible: boolean = false;
  isConfirmModalVisible: boolean = false;
  isConfirmActivateModalVisible: boolean = false;

  constructor(
    private router: Router,
    private countryService: CountryService,
    private constantsService: ConstantsService
  ) { }

  ngOnInit() {
    this.loadCountries();
  }

  loadCountries() {
    let filter: string = 'page_number=1&page_size=100&is_active=' + this.isActive;

    this.countryService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.countries = response.data.records;
        this.totalCountries = response.data.total;
        this.countriesFound = this.countries && this.countries.length > 0;
      }
    });
  }

  addCountry() {
    this.router.navigate([this.constantsService.NAVIGATE.COUNTRY_ADD]);
  }

  confirmDelete(country: any) {
    this.countryToDelete = country;
    this.isConfirmModalVisible = true;
  }

  deleteCountry() {
    if (this.countryToDelete && this.countryToDelete._id) {
      this.countryService.remove(this.countryToDelete._id).subscribe(
        (response: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'Country deleted successfully!';
          this.isModalVisible = true;
          this.loadCountries(); // Reload the list
        },
        (error: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Error';
          this.modalBody = error?.error?.message || 'Failed to delete country.';
          this.isModalVisible = true;
        }
      );
    }
  }

  cancelDelete() {
    this.countryToDelete = null;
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

  confirmActivate(country: any) {
    this.countryToActivate = country;
    this.isConfirmActivateModalVisible = true;
  }

  activateCountry() {
    if (this.countryToActivate && this.countryToActivate._id) {
      this.countryService.update(this.countryToActivate._id, { is_active: true }).subscribe(
        (response: any) => {
          this.isConfirmActivateModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'Country activated successfully!';
          this.isModalVisible = true;
          this.loadCountries();
        },
        (error: any) => {
          this.isConfirmActivateModalVisible = false;
          this.modalTitle = 'Error';
          this.modalBody = error?.error?.message || 'Failed to activate country.';
          this.isModalVisible = true;
        }
      );
    }
  }

  cancelActivate() {
    this.countryToActivate = null;
    this.isConfirmActivateModalVisible = false;
  }

  handleConfirmActivateModalToggle(event: boolean) {
    this.isConfirmActivateModalVisible = event;
  }
}
