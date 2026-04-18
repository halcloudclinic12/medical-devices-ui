import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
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
  selector: 'app-city-view',
  standalone: true,
  templateUrl: './city-view.component.html',
  styleUrl: './city-view.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class CityViewComponent implements OnInit {
  _id: any;
  state_id: string = '';
  modalBody: string = '';
  country_id: string = '';
  modalTitle: string = '';

  city: any;
  states: any[] = [];
  countries: any[] = [];
  originalCity: any = {};

  isEditing = false;
  isActive: boolean = true;
  statesFound: boolean = false;
  statesLoaded: boolean = false;
  countriesFound: boolean = false;
  isModalVisible: boolean = false;
  countriesLoaded: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private cityService: CityService,
    private stateService: StateService,
    private countryService: CountryService,
    private constantsService: ConstantsService
  ) {
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this._id = params.get('id');
      this.loadCountries().then(() => {
        this.loadCity();
      });
    });
  }

  loadCity() {
    if (this._id) {
      this.cityService.find(this._id).subscribe((response: any) => {
        if (response && response.data) {
          this.city = response.data;
          this.state_id = this.city.state_id;
          this.country_id = this.city.country_id;

          this.loadStates();

          this.city.date_of_birth = this.city.date_of_birth
            ? new Date(this.city.date_of_birth).toISOString().split('T')[0]
            : '';

          // Save original values for canceling
          this.originalCity = { ...this.city };
        }
      });
    }
  }

  loadCountries() {
    return new Promise((resolve, reject) => {
      let filter: string = 'page_number=1&page_size=100&country_id=' + this.country_id;

      this.countryService.records(filter).subscribe((response: any) => {
        if (response && response.data) {
          this.countries = response.data.records;
          this.countriesLoaded = true;
          this.countriesFound = this.countries && this.countries.length > 0;

          resolve(null);
        } else {
          reject(null);
        }
      });
    });
  }

  loadStates() {
    let filter: string = 'page_number=1&page_size=100&country_id=' + this.country_id;

    this.stateService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.states = response.data.records;
        this.statesLoaded = true;
        this.statesFound = this.states && this.states.length > 0;
      }
    });
  }

  updateCity() {
    if (!this.city._id) {
      return;
    }

    const updateData = {
      code: this.city.code,
      name: this.city.name,
      state_id: this.state_id,
      country_id: this.country_id,
      is_active: this.city.is_active
    };

    this.cityService.update(this.city._id, updateData).subscribe((response: any) => {
      this.isEditing = false;
      this.isModalVisible = true;
      this.modalTitle = 'Success';
      this.modalBody = 'City updated successfully!';
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to update city.';
      this.isModalVisible = true;
    });
  }

  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.city = { ...this.originalCity }; // Restore original values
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
