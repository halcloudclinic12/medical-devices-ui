import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import {
  ColComponent, TextColorDirective, CardComponent, CardHeaderComponent,
  CardBodyComponent, FormDirective, FormLabelDirective, FormControlDirective,
  ButtonDirective, RowComponent, ModalBodyComponent, ModalComponent, ModalFooterComponent,
  ModalHeaderComponent, ModalTitleDirective
} from '@coreui/angular';

import { ConstantsService } from '../../../services/constants.service';
import { ParameterService } from '../../../services/parameter.service';

@Component({
  selector: 'app-parameter-ranges-add',
  standalone: true,
  templateUrl: './parameter-add.component.html',
  styleUrl: './parameter-add.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class ParameterAddComponent implements OnInit {
  _id: any;
  parameter: any = {};
  originalParameterRange: any = {}; // ✅ Store original values

  tests: any[];
  states: any[] = [];
  countries: any[] = [];

  modalBody: string = '';
  modalTitle: string = '';

  isModalVisible: boolean = false;

  isEditing = false; // ✅ Track edit mode

  constructor(
    private router: Router,
    public constants: ConstantsService,
    private parameterService: ParameterService
  ) {
    this.parameter.test_name = '';

    this.tests = [
      { label: 'Basic', value: this.constants.TEST_TYPE.BASIC },
      { label: 'Hba1c', value: this.constants.TEST_TYPE.HBA1C },
      { label: 'Lipid', value: this.constants.TEST_TYPE.LIPID }
    ];
  }

  ngOnInit(): void {
  }

  saveParameter() {
    this.parameterService.save(this.parameter).subscribe((response: any) => {
      this.parameter = {};
      this.isModalVisible = true;
      this.modalTitle = 'Success';
      this.modalBody = 'Parameter added successfully!';
    }, (error: any) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to add parameter.';
      this.isModalVisible = true;
    });
  }

  showParameters() {
    this.router.navigate(['/parameters']);
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }
}
