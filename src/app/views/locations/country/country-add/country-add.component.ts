import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import {
  ColComponent, TextColorDirective, CardComponent, CardHeaderComponent,
  CardBodyComponent, FormDirective, FormLabelDirective, FormControlDirective,
  ButtonDirective, RowComponent, ModalBodyComponent, ModalComponent, ModalFooterComponent,
  ModalHeaderComponent, ModalTitleDirective
} from '@coreui/angular';

import { CountryService } from '../../../../services/country.service';
import { ConstantsService } from '../../../../services/constants.service';

@Component({
  selector: 'app-country-add',
  standalone: true,
  templateUrl: './country-add.component.html',
  styleUrl: './country-add.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class CountryAddComponent {
  _id: any;
  country: any = {};
  originalCountry: any = {};

  modalBody: string = '';
  modalTitle: string = '';

  isEditing = false;
  isModalVisible: boolean = false;

  constructor(
    private router: Router,
    private countryService: CountryService,
    private constantsService: ConstantsService
  ) {
  }

  saveCountry() {
    const saveData = {
      name: this.country.name,
      code: this.country.code
    };

    this.countryService.save(saveData).subscribe((response: any) => {
      this.country = {};
      this.isModalVisible = true;
      this.modalTitle = 'Success';
      this.modalBody = 'Country added successfully!';
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to add country.';
      this.isModalVisible = true;
    });
  }

  showCountries() {
    this.router.navigate([this.constantsService.NAVIGATE.COUNTRIES]);
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }
}
