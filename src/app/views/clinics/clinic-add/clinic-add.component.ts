import { CommonModule } from '@angular/common';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule, NgForm } from '@angular/forms';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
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
  selector: 'app-clinic-add',
  standalone: true,
  templateUrl: './clinic-add.component.html',
  styleUrl: './clinic-add.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class ClinicAddComponent implements OnInit {
  @ViewChild('clinicForm') clinicForm!: NgForm;

  _id: any;
  customer: any;

  cities: any[] = [];
  states: any[] = [];
  countries: any[] = [];

  city_id: string;
  state_id: string;
  country_id: string;
  modalBody: string = '';
  modalTitle: string = '';

  isEditing = false;
  isDisabled: boolean = true;
  citiesFound: boolean = false;
  statesFound: boolean = false;
  countriesFound: boolean = false;
  isModalVisible: boolean = false;

  clinic: any = {
    password: ''
  };
  originalClinic: any = {}; // ✅ Store original values

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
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

  ngOnInit(): void {
    this.loadCountries();
  }

  saveClinic() {
    if (this.clinicForm.invalid) {
      Object.values(this.clinicForm.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }

    const saveData = {
      city_id: this.city_id,
      state_id: this.state_id,
      country_id: this.country_id,

      name: this.clinic.name,
      email: this.clinic.email,
      address: this.clinic.address,
      password: this.clinic.password,
      customer_id: this.customer._id,
      clinic_id: this.clinic.clinic_id,
      is_active: this.clinic.is_active,
      phone_number: this.clinic.phone_number
    };

    this.clinicService.save(saveData).subscribe({
      next: (response: any) => {
        this.clinic = {};
        this.isModalVisible = true;
        this.modalTitle = 'Success';
        this.modalBody = 'Clinic added successfully!';

        this.clinicForm.resetForm();

        this.city_id = '';
        this.state_id = '';
        this.country_id = '';
      }, error: (err) => {
        this.modalTitle = 'Error';
        this.modalBody = err?.error?.data?.error?.message ?? 'Failed to add clinic.';
        this.isModalVisible = true;

        this.clinicForm.resetForm();
      }
    });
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
        this.country_id = '';
        this.countries = response.data.records;
        this.countriesFound = this.countries && this.countries.length > 0;
      }
    });
  }

  loadStates() {
    this.cities = [];
    this.city_id = '';
    this.isDisabled = true;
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
    this.cities = [];
    this.city_id = '';
    this.isDisabled = true;
    let filter: string = 'page_number=1&page_size=100&state_id=' + this.state_id;

    this.cityService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.city_id = '';
        this.cities = response.data.records;
        this.citiesFound = this.cities && this.cities.length > 0;
      }
    });
  }

  selectCity() {
    this.isDisabled = this.city_id.length == 0;
    this.cdr.detectChanges();
  }
}
