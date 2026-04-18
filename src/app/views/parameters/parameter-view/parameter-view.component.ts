import { Component } from '@angular/core';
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

import { ParameterService } from '../../../services/parameter.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'app-parameter-view',
  standalone: true,
  templateUrl: './parameter-view.component.html',
  styleUrl: './parameter-view.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class ParameterViewComponent {
  _id: any;
  testName: string = '';
  modalBody: string = '';
  modalTitle: string = '';

  range: any = {};
  parameter: any = {};
  originalParameter: any = {}; // ✅ Store original values

  tests: any[];
  states: any[] = [];
  countries: any[] = [];

  isEditing = false;
  isModalVisible: boolean = false;
  isAddParameterModalVisible: boolean = false

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public constants: ConstantsService,
    private parameterService: ParameterService,
  ) {
    this.tests = [
      { label: 'Basic', value: this.constants.TEST_TYPE.BASIC },
      { label: 'Hba1c', value: this.constants.TEST_TYPE.HBA1C },
      { label: 'Lipid', value: this.constants.TEST_TYPE.LIPID }
    ];
  }


  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this._id = params.get('id');
      this.loadParameter();
    });
  }

  loadParameter() {
    if (this._id) {
      this.parameterService.find(this._id).subscribe((response: any) => {
        if (response && response.data) {
          this.parameter = response.data;

          if (this.parameter.ranges) {
            this.parameter.ranges = this.parameter.ranges.sort((a: any, b: any) => a.sort_order - b.sort_order);
          }

          // Save original values for canceling
          this.originalParameter = { ...this.parameter };
        }
      });
    }
  }

  showParameterAdd() {
    this.isAddParameterModalVisible = true;
  }

  addParameter() {
    if (!this.parameter.ranges) {
      this.parameter.ranges = [];
    }

    this.parameter.ranges.push(this.range);

    this.updateParameter();
  }

  updateParameter() {
    if (!this.parameter._id) {
      return;
    }

    this.parameterService.update(this.parameter._id, this.parameter).subscribe((response: any) => {
      this.range = {};

      this.handleAddParameterModalToggle(false);

      this.modalTitle = 'Success';
      this.modalBody = 'Parameter range updated successfully!';
      this.isModalVisible = true;

      this.loadParameter();
    }, (error: any) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to update parameter range.';
      this.isModalVisible = true;
    });
  }

  removeRangeValue(range: any) {
    this.parameter.ranges = this.parameter.ranges.filter((item: any) => item.label !== range.label);
    this.updateParameter();
  }


  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.parameter = { ...this.originalParameter }; // Restore original values
  }

  showParameters() {
    this.router.navigate(['/parameters']);
  }

  closeModal() {
    this.isModalVisible = false;
  }
  closeAddParameterModal() {
    this.isAddParameterModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }
  handleAddParameterModalToggle(event: boolean) {
    this.isAddParameterModalVisible = event;
  }
}
