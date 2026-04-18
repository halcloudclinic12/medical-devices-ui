import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import {
  RowComponent, ColComponent, TextColorDirective, CardComponent, ModalComponent,
  CardHeaderComponent, CardBodyComponent, TableDirective, ButtonDirective,
  ModalHeaderComponent, ModalTitleDirective, ModalBodyComponent, ModalFooterComponent
} from '@coreui/angular';

import { CityService } from '../../../../services/city.service';
import { StateService } from '../../../../services/state.service';
import { CountryService } from '../../../../services/country.service';
import { ConstantsService } from '../../../../services/constants.service';

@Component({
  selector: 'city-list',
  standalone: true,
  templateUrl: './city-list.component.html',
  styleUrl: './city-list.component.scss',
  imports: [
    CommonModule, RouterModule, FormsModule, RowComponent, ColComponent,
    TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, IconDirective, ButtonDirective, ModalComponent,
    ModalHeaderComponent, ModalTitleDirective, ModalBodyComponent, ModalFooterComponent
  ]
})
export class CityListComponent implements OnInit {
  cities: any[] = [];
  states: any[] = [];
  countries: any[] = [];

  state_id: any;
  country_id: any;

  totalCities: number = 0;
  isActive: boolean = true;
  citiesFound: boolean = false;
  statesFound: boolean = false;
  countriesFound: boolean = false;
  isModalVisible: boolean = false;
  isConfirmModalVisible: boolean = false;
  isConfirmActivateModalVisible: boolean = false;

  // Modal properties
  modalBody: string = '';
  modalTitle: string = '';
  cityToDelete: any = null;
  cityToActivate: any = null;

  constructor(
    private router: Router,
    private cityService: CityService,
    private stateService: StateService,
    private countryService: CountryService,
    private constantsService: ConstantsService
  ) {
  }

  ngOnInit() {
    this.state_id = '';
    this.country_id = '';
    this.loadCountries();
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

  loadStatesAndCities() {
    this.state_id = '';

    this.loadStates();
    this.loadCities();
  }

  loadStates() {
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
    let filter: string = 'page_number=1&page_size=100&is_active=' + this.isActive

    if (this.state_id && this.state_id.trim().length > 0) {
      filter += '&state_id=' + this.state_id;
    }
    if (this.country_id && this.country_id.trim().length > 0) {
      filter += '&country_id=' + this.country_id;
    }

    this.cityService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.cities = response.data.records;
        this.totalCities = response.data.total;
        this.citiesFound = this.cities && this.cities.length > 0;
      }
    });
  }

  addCity() {
    this.router.navigate([this.constantsService.NAVIGATE.CITY_ADD]);
  }

  confirmDelete(city: any) {
    this.cityToDelete = city;
    this.isConfirmModalVisible = true;
  }

  deleteCity() {
    if (this.cityToDelete && this.cityToDelete._id) {
      this.cityService.remove(this.cityToDelete._id).subscribe(
        (response: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'City deleted successfully!';
          this.isModalVisible = true;
          this.loadCities(); // Reload the list
        },
        (error: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Error';
          this.modalBody = error?.error?.message || 'Failed to delete city.';
          this.isModalVisible = true;
        }
      );
    }
  }

  cancelDelete() {
    this.cityToDelete = null;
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

  confirmActivate(city: any) {
    this.cityToActivate = city;
    this.isConfirmActivateModalVisible = true;
  }

  activateCity() {
    if (this.cityToActivate && this.cityToActivate._id) {
      this.cityService.update(this.cityToActivate._id, { is_active: true }).subscribe(
        (response: any) => {
          this.isConfirmActivateModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'City activated successfully!';
          this.isModalVisible = true;
          this.loadCities(); // Reload the list
        },
        (error: any) => {
          this.isConfirmActivateModalVisible = false;
          this.modalTitle = 'Error';
          this.modalBody = error?.error?.message || 'Failed to activate city.';
          this.isModalVisible = true;
        }
      );
    }
  }

  cancelActivate() {
    this.cityToActivate = null;
    this.isConfirmActivateModalVisible = false;
  }

  handleConfirmActivateModalToggle(event: boolean) {
    this.isConfirmActivateModalVisible = event;
  }
}
