import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import {
  RowComponent, ColComponent, TextColorDirective, CardComponent, CardHeaderComponent,
  CardBodyComponent, TableDirective, ButtonDirective, ModalComponent, ModalHeaderComponent,
  ModalTitleDirective, ModalBodyComponent, ModalFooterComponent
} from '@coreui/angular';

import { CityService } from '../../../services/city.service';
import { StateService } from '../../../services/state.service';
import { ClinicService } from '../../../services/clinic.service';
import { CountryService } from '../../../services/country.service';
import { SessionService } from '../../../services/session.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'clinic-list',
  standalone: true,
  templateUrl: './clinic-list.component.html',
  styleUrl: './clinic-list.component.scss',
  imports: [
    CommonModule, RouterModule, FormsModule, RowComponent, ColComponent,
    TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, IconDirective, ButtonDirective, ModalComponent, ModalHeaderComponent,
    ModalTitleDirective, ModalBodyComponent, ModalFooterComponent
  ]
})
export class ClinicListComponent implements OnInit {
  city_id: string = '';
  state_id: string = '';
  country_id: string = '';

  customer: any;

  cities: any[] = [];
  states: any[] = [];
  clinics: any[] = [];
  countries: any[] = [];

  countryMap: any = {};

  totalClinics: number = 0;
  isActive: boolean = true;
  citiesFound: boolean = false;
  statesFound: boolean = false;
  clinicsFound: boolean = false;
  countriesFound: boolean = false;

  // Modal properties
  modalBody: string = '';
  modalTitle: string = '';
  clinicToDelete: any = null;
  clinicToActivate: any = null;
  isModalVisible: boolean = false;
  isConfirmModalVisible: boolean = false;
  isConfirmActivateModalVisible: boolean = false;

  constructor(
    private router: Router,
    private cityService: CityService,
    private stateService: StateService,
    public constants: ConstantsService,
    private clinicService: ClinicService,
    private countryService: CountryService,
    private sessionService: SessionService,
  ) {
    this.customer = this.sessionService.getCustomer();
  }

  ngOnInit() {
    this.loadClinics();
    this.loadCountries();
  }

  loadClinics() {
    let filter: string = 'page_number=1&page_size=100&customer_id=' + this.customer._id + '&is_active=' + this.isActive;

    if (this.city_id && this.city_id.trim().length > 0) {
      filter += '&city_id=' + this.city_id;
    }
    if (this.state_id && this.city_id.trim().length > 0) {
      filter += '&state_id=' + this.state_id;
    }
    if (this.country_id && this.city_id.trim().length > 0) {
      filter += '&country_id=' + this.country_id;
    }

    this.clinicService.records(filter).subscribe((response: any) => {
      if (response && response.data && response.data.records) {
        this.clinics = response.data.records;
        this.totalClinics = response.data.total;
        this.clinicsFound = this.clinics && this.clinics.length > 0;
      }
    });
  }

  loadCountries() {
    let filter: string = 'page_number=1&page_size=100';

    this.countryService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.country_id = '';
        this.countries = response.data.records;
        this.countriesFound = this.countries && this.countries.length > 0;
      }
    });
  }

  loadStatesAndClinics() {
    this.loadStates();
    this.loadClinics();
  }

  loadStates() {
    this.clinics = [];
    this.clinicsFound = false;
    let filter: string = 'page_number=1&page_size=100&country_id=' + this.country_id;

    this.stateService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.state_id = '';
        this.states = response.data.records;
        this.statesFound = this.states && this.states.length > 0;
      }
    });
  }

  loadCities() {
    // Load clinics for state
    this.loadClinics();

    this.cities = [];
    this.clinics = [];
    this.city_id = '';
    this.clinicsFound = false;
    let filter: string = 'page_number=1&page_size=100&country_id=' + this.country_id + '&state_id=' + this.state_id;

    this.cityService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.city_id = '';
        this.cities = response.data.records;
        this.citiesFound = this.cities && this.cities.length > 0;
      }
    });
  }

  addClinic() {
    this.router.navigate([this.constants.NAVIGATE.CLINIC_ADD]);
  }

  showCustomers() {
    this.router.navigate([this.constants.NAVIGATE.CUSTOMERS]);
  }

  confirmDelete(clinic: any) {
    this.clinicToDelete = clinic;
    this.isConfirmModalVisible = true;
  }

  deleteClinic() {
    if (this.clinicToDelete && this.clinicToDelete._id) {
      this.clinicService.remove(this.clinicToDelete._id).subscribe(
        (response: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'Clinic deleted successfully!';
          this.isModalVisible = true;
          this.loadClinics(); // Reload the list
        },
        (error: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Error';
          this.modalBody = error?.error?.message || 'Failed to delete clinic.';
          this.isModalVisible = true;
        }
      );
    }
  }

  cancelDelete() {
    this.clinicToDelete = null;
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

  confirmActivate(clinic: any) {
    this.clinicToActivate = clinic;
    this.isConfirmActivateModalVisible = true;
  }

  activateClinic() {
    if (this.clinicToActivate && this.clinicToActivate._id) {
      this.clinicService.update(this.clinicToActivate._id, { is_active: true }).subscribe(
        (response: any) => {
          this.isConfirmActivateModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'Clinic activated successfully!';
          this.isModalVisible = true;
          this.loadClinics(); // Reload the list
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
    this.clinicToActivate = null;
    this.isConfirmActivateModalVisible = false;
  }

  handleConfirmActivateModalToggle(event: boolean) {
    this.isConfirmActivateModalVisible = event;
  }
}

