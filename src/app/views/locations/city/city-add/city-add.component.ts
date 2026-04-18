import { Component, OnInit } from '@angular/core';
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

import { CityService } from '../../../../services/city.service';
import { StateService } from '../../../../services/state.service';
import { CountryService } from '../../../../services/country.service';
import { ConstantsService } from '../../../../services/constants.service';

@Component({
  selector: 'app-city-add',
  standalone: true,
  templateUrl: './city-add.component.html',
  styleUrl: './city-add.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class CityAddComponent implements OnInit {
  _id: any;
  city: any = {};
  states: any[] = [];
  countries: any[] = [];

  state_id: string;
  country_id: string;
  modalBody: string = '';
  modalTitle: string = '';

  isEditing = false;
  statesFound: boolean = false;
  statesLoaded: boolean = false;
  countriesFound: boolean = false;
  isModalVisible: boolean = false;

  originalCity: any = {};

  constructor(
    private router: Router,
    private cityService: CityService,
    private stateService: StateService,
    private countryService: CountryService,
    private constantsService: ConstantsService
  ) {
    this.state_id = '';
    this.country_id = '';
  }

  ngOnInit(): void {
    this.loadCountries();
  }

  saveCity() {
    const saveData = {
      name: this.city.name,
      code: this.city.code,
      state_id: this.state_id,
      country_id: this.country_id
    };

    this.cityService.save(saveData).subscribe((response: any) => {
      this.city = {};
      this.isModalVisible = true;
      this.modalTitle = 'Success';
      this.modalBody = 'City added successfully!';
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to add city.';
      this.isModalVisible = true;
    });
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

  showCities() {
    this.router.navigate([this.constantsService.NAVIGATE.CITIES]);
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }
}
