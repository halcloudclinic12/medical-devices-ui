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

import { StateService } from '../../../../services/state.service';
import { CountryService } from '../../../../services/country.service';
import { ConstantsService } from '../../../../services/constants.service';

@Component({
  selector: 'state-list',
  standalone: true,
  templateUrl: './state-list.component.html',
  styleUrl: './state-list.component.scss',
  imports: [
    CommonModule, RouterModule, FormsModule, RowComponent, ColComponent,
    TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, IconDirective, ButtonDirective, ModalComponent,
    ModalHeaderComponent, ModalTitleDirective, ModalBodyComponent, ModalFooterComponent
  ]
})
export class StateListComponent implements OnInit {
  country_id: string = '';

  states: any[] = [];
  countries: any[] = [];
  totalStates: number = 0;
  isActive: boolean = true;
  statesFound: boolean = false;
  countriesFound: boolean = false;

  // Modal properties
  modalBody: string = '';
  modalTitle: string = '';
  stateToDelete: any = null;
  stateToActivate: any = null;
  isModalVisible: boolean = false;
  isConfirmModalVisible: boolean = false;
  isConfirmActivateModalVisible: boolean = false;

  constructor(
    private router: Router,
    private stateService: StateService,
    private countryService: CountryService,
    private constantsService: ConstantsService
  ) {
  }

  ngOnInit() {
    this.loadCountries();
  }

  loadCountries() {
    let filter: string = 'page_number=1&page_size=100';

    this.countryService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.countries = response.data.records;
        this.countriesFound = this.countries && this.countries.length > 0;
      }
    });
  }

  loadStates() {
    let filter: string = 'page_number=1&page_size=100&country_id=' + this.country_id + '&is_active=' + this.isActive;

    this.stateService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.states = response.data.records;
        this.totalStates = response.data.total;
        this.statesFound = this.states && this.states.length > 0;
      }
    });
  }

  addState() {
    console.log(this.constantsService.NAVIGATE.STATE_ADD);
    this.router.navigate([this.constantsService.NAVIGATE.STATE_ADD]);
  }

  confirmDelete(state: any) {
    this.stateToDelete = state;
    this.isConfirmModalVisible = true;
  }

  deleteState() {
    if (this.stateToDelete && this.stateToDelete._id) {
      this.stateService.remove(this.stateToDelete._id).subscribe(
        (response: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'State deleted successfully!';
          this.isModalVisible = true;
          this.loadStates(); // Reload the list
        },
        (error: any) => {
          this.isConfirmModalVisible = false;
          this.modalTitle = 'Error';
          this.modalBody = error?.error?.message || 'Failed to delete state.';
          this.isModalVisible = true;
        }
      );
    }
  }

  cancelDelete() {
    this.stateToDelete = null;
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

  confirmActivate(state: any) {
    this.stateToActivate = state;
    this.isConfirmActivateModalVisible = true;
  }

  activateState() {
    if (this.stateToActivate && this.stateToActivate._id) {
      this.stateService.update(this.stateToActivate._id, { is_active: true }).subscribe(
        (response: any) => {
          this.isConfirmActivateModalVisible = false;
          this.modalTitle = 'Success';
          this.modalBody = 'State activated successfully!';
          this.isModalVisible = true;
          this.loadStates(); // Reload the list
        },
        (error: any) => {
          this.isConfirmActivateModalVisible = false;
          this.modalTitle = 'Error';
          this.modalBody = error?.error?.message || 'Failed to activate state.';
          this.isModalVisible = true;
        }
      );
    }
  }

  cancelActivate() {
    this.stateToActivate = null;
    this.isConfirmActivateModalVisible = false;
  }

  handleConfirmActivateModalToggle(event: boolean) {
    this.isConfirmActivateModalVisible = event;
  }
}

