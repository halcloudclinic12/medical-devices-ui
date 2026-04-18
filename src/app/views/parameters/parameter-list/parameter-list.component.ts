import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import {
  RowComponent, ColComponent, TextColorDirective, CardComponent,
  CardHeaderComponent, CardBodyComponent, TableDirective, ButtonDirective
} from '@coreui/angular';

import { ParameterService } from '../../../services/parameter.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'parameter-list',
  standalone: true,
  templateUrl: './parameter-list.component.html',
  styleUrl: './parameter-list.component.scss',
  imports: [
    CommonModule, RouterModule, FormsModule, RowComponent, ColComponent,
    TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, IconDirective, ButtonDirective
  ]
})
export class ParameterListComponent implements OnInit {
  parameters: any[] = [];
  filteredParameters: any[] = [];

  tests: any[];

  testName: string = '';

  totalParameters: number = 0;
  parametersFound: boolean = false;
  filteredParametersFound: boolean = false;

  constructor(
    private router: Router,
    public constants: ConstantsService,
    private parameterService: ParameterService
  ) {
    this.tests = [
      { label: 'Basic', value: this.constants.TEST_TYPE.BASIC },
      { label: 'Hba1c', value: this.constants.TEST_TYPE.HBA1C },
      { label: 'Lipid', value: this.constants.TEST_TYPE.LIPID }
    ];
  }

  ngOnInit() {
    this.loadParameters();
  }

  loadParameters() {
    let filter: string = 'page_number=1&page_size=100';

    this.parameterService.records(filter).subscribe((response: any) => {
      if (response && response.data && response.data.records) {
        this.parameters = response.data.records;
        this.totalParameters = response.data.total;
        this.parametersFound = this.parameters && this.parameters.length > 0;
        this.filteredParametersFound = this.parametersFound;

        if (this.parametersFound) {
          this.filteredParameters = [...this.parameters]; // Initialize with all parameters
        }
      }
    });
  }

  onTestNameChange() {
    if (this.testName) {
      this.filteredParameters = this.parameters.filter(param => param.test_name === this.testName);
    } else {
      this.filteredParameters = [...this.parameters];
    }
    this.filteredParametersFound = this.filteredParameters && this.filteredParameters.length > 0;
  }

  addParameter() {
    this.router.navigate(['/parameters/add']);
  }
}
