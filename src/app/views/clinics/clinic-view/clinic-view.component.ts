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

import { CityService } from '../../../services/city.service';
import { StateService } from '../../../services/state.service';
import { ClinicService } from '../../../services/clinic.service';
import { CountryService } from '../../../services/country.service';
import { SessionService } from '../../../services/session.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'app-clinic-view',
  standalone: true,
  templateUrl: './clinic-view.component.html',
  styleUrl: './clinic-view.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class ClinicViewComponent {
  _id: any;

  clinic: any = {};
  customer: any = {};
  originalClinic: any = {}; // ✅ Store original values

  cities: any[] = [];
  states: any[] = [];
  countries: any[] = [];

  city_id: string;
  state_id: string;
  country_id: string;
  modalBody: string = '';
  modalTitle: string = '';
  totalClinics: number = 0;

  isEditing = false;
  isDisabled: boolean = true;
  citiesFound: boolean = false;
  statesFound: boolean = false;
  clinicsFound: boolean = false;
  countriesFound: boolean = false;
  isModalVisible: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private cityService: CityService,
    public constants: ConstantsService,
    private stateService: StateService,
    private clinicService: ClinicService,
    private countryService: CountryService,
    private sessionService: SessionService
  ) {
    this.city_id = '';
    this.state_id = '';
    this.country_id = '';

    this.customer = this.sessionService.getCustomer();
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this._id = params.get('id');
      this.loadClinic();
    });
  }

  loadClinic() {
    if (this._id) {
      this.clinicService.find(this._id).subscribe((response: any) => {
        if (response && response.data) {
          this.clinic = response.data;

          // Save original values for canceling
          this.originalClinic = { ...this.clinic };

          this.city_id = this.clinic.city_id;
          this.state_id = this.clinic.state_id;
          this.country_id = this.clinic.country_id;

          this.loadCountries();
        }
      });
    }
  }

  updateClinic() {
    if (!this.clinic._id) {
      return;
    }

    const updateData = {
      city_id: this.city_id,
      name: this.clinic.name,
      state_id: this.state_id,
      email: this.clinic.email,
      country_id: this.country_id,
      address: this.clinic.address,
      customer_id: this.customer._id,
      password: this.clinic.password,
      clinic_id: this.clinic.clinic_id,
      is_active: this.clinic.is_active,
      phone_number: this.clinic.phone_number
    };

    this.clinicService.update(this.clinic._id, updateData).subscribe((response: any) => {
      if (response && response.data && response.data.success === false) {
        this.modalTitle = 'Failed';
        this.modalBody = response.data.message || 'Clinic update failed.';
      } else {
        this.modalTitle = 'Success';
        this.modalBody = 'Clinic updated successfully!';
      }
      this.isEditing = false;
      this.isModalVisible = true;
    }, (err) => {
      this.isEditing = true;
      this.modalTitle = 'Error';
      this.modalBody = err?.error?.data?.error?.message ?? 'Failed to update clinic.';
      this.isModalVisible = true;
    });
  }

  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.clinic = { ...this.originalClinic }; // Restore original values
  }

  showClinics() {
    this.router.navigate([this.constants.NAVIGATE.CLINICS]);
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }

  loadCountries() {
    this.cities = [];
    this.states = [];
    this.city_id = '';
    this.state_id = '';
    this.isDisabled = true;
    let filter: string = 'page_number=1&page_size=100';

    this.countryService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.countries = response.data.records;
        this.countriesFound = this.countries && this.countries.length > 0;

        this.country_id = this.clinic.country_id;

        this.loadStates();
      }
    });
  }

  loadStates() {
    let filter: string = 'page_number=1&page_size=100&country_id=' + this.country_id;

    this.stateService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.states = response.data.records;
        this.statesFound = this.states && this.states.length > 0;

        this.state_id = this.clinic.state_id;

        this.loadCities();
      }
    });
  }

  loadCities() {
    this.cities = [];
    this.city_id = '';
    this.isDisabled = true;
    let filter: string = 'page_number=1&page_size=100&country_id=' + this.country_id + '&state_id=' + this.state_id;

    this.cityService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.cities = response.data.records;
        this.citiesFound = this.cities && this.cities.length > 0;

        this.city_id = this.clinic.city_id;
      }
    });
  }
}
