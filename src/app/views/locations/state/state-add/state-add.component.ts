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

import { StateService } from '../../../../services/state.service';
import { CountryService } from '../../../../services/country.service';
import { ConstantsService } from '../../../../services/constants.service';

@Component({
  selector: 'app-state-add',
  standalone: true,
  templateUrl: './state-add.component.html',
  styleUrl: './state-add.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class StateAddComponent implements OnInit {
  _id: any;
  modalBody: string = '';
  modalTitle: string = '';

  state: any;

  countries: any[] = [];

  isEditing = false;
  isModalVisible: boolean = false;
  countriesLoaded: boolean = false;

  constructor(
    private router: Router,
    private stateService: StateService,
    private countryService: CountryService,
    private constantsService: ConstantsService
  ) {
    this.setupFormData();
  }

  ngOnInit(): void {
    this.loadCountries();
  }

  loadCountries() {
    let filter: string = 'page_number=1&page_size=100';

    this.countryService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.countries = response.data.records;
        this.countriesLoaded = true;
      }
    });
  }

  setupFormData() {
    this.state = {
      code: '',
      name: '',
      country_id: ''
    };
  }

  saveState() {
    const saveData = {
      name: this.state.name,
      code: this.state.code,
      country_id: this.state.country_id
    };

    this.stateService.save(saveData).subscribe((response: any) => {
      this.setupFormData();
      this.isModalVisible = true;
      this.modalTitle = 'Success';
      this.modalBody = 'State added successfully!';
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to add state.';
      this.isModalVisible = true;
    });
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
