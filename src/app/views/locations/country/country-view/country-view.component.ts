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

import { CountryService } from '../../../../services/country.service';
import { ConstantsService } from '../../../../services/constants.service';

@Component({
  selector: 'app-country-view',
  standalone: true,
  templateUrl: './country-view.component.html',
  styleUrl: './country-view.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class CountryViewComponent implements OnInit {
  _id: any;
  country: any = {};
  modalBody: string = '';
  modalTitle: string = '';
  isModalVisible: boolean = false;
  isEditing = false; // ✅ Track edit mode
  originalCountry: any = {}; // ✅ Store original values

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private countryService: CountryService,
    private constantsService: ConstantsService
  ) {
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this._id = params.get('id');
      this.loadCountry();
    });
  }

  loadCountry() {
    if (this._id) {
      this.countryService.find(this._id).subscribe((response: any) => {
        if (response && response.data) {
          this.country = response.data;

          this.country.date_of_birth = this.country.date_of_birth
            ? new Date(this.country.date_of_birth).toISOString().split('T')[0]
            : '';

          // Save original values for canceling
          this.originalCountry = { ...this.country };
        }
      });
    }
  }

  updateCountry() {
    if (!this.country._id) {
      return;
    }

    const updateData = {
      code: this.country.code,
      name: this.country.name,
      is_active: this.country.is_active
    };

    this.countryService.update(this.country._id, updateData).subscribe((response: any) => {
      this.isEditing = false;
      this.isModalVisible = true;
      this.modalTitle = 'Success';
      this.modalBody = 'Country updated successfully!';
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to update country.';
      this.isModalVisible = true;
    });
  }

  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.country = { ...this.originalCountry }; // Restore original values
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
