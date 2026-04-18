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

import { StateService } from '../../../../services/state.service';
import { CountryService } from '../../../../services/country.service';
import { ConstantsService } from '../../../../services/constants.service';
@Component({
  selector: 'app-state-view',
  standalone: true,
  templateUrl: './state-view.component.html',
  styleUrl: './state-view.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class StateViewComponent implements OnInit {
  _id: any;
  state: any = {};
  countries: any[] = [];
  originalState: any = {};

  modalBody: string = '';
  modalTitle: string = '';

  isEditing = false;
  countriesFound: boolean = false;
  isModalVisible: boolean = false;
  countriesLoaded: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private stateService: StateService,
    private countryService: CountryService,
    private constantsService: ConstantsService
  ) { }

  ngOnInit() {
    this.loadCountries();

    this.route.paramMap.subscribe(params => {
      this._id = params.get('id');
      this.loadState();
    });
  }

  loadCountries() {
    let filter: string = 'page_number=1&page_size=100';

    this.countryService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.countries = response.data.records;
        this.countriesLoaded = true;
        this.countriesFound = this.countries && this.countries.length > 0;
      }
    });
  }

  loadState() {
    if (this._id) {
      this.stateService.find(this._id).subscribe((response: any) => {
        if (response && response.data) {
          this.state = response.data;

          this.state.date_of_birth = this.state.date_of_birth
            ? new Date(this.state.date_of_birth).toISOString().split('T')[0]
            : '';

          // Save original values for canceling
          this.originalState = { ...this.state };
        }
      });
    }
  }

  updateState() {
    if (!this.state._id) {
      return;
    }

    const updateData = {
      code: this.state.code,
      name: this.state.name,
      is_active: this.state.is_active,
      country_id: this.state.country_id
    };

    this.stateService.update(this.state._id, updateData).subscribe((response: any) => {
      this.isEditing = false;
      this.isModalVisible = true;
      this.modalTitle = 'Success';
      this.modalBody = 'State updated successfully!';
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to update state.';
      this.isModalVisible = true;
    });
  }

  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.state = { ...this.originalState }; // Restore original values
  }

  showStates() {
    this.router.navigate([this.constantsService.NAVIGATE.STATES]);
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }
}
