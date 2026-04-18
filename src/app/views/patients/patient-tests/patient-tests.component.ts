import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IconDirective } from '@coreui/icons-angular';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { RowComponent, ColComponent, TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent, TableDirective } from '@coreui/angular';

import { TestService } from '../../../services/test.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'app-patient-tests',
  standalone: true,
  templateUrl: './patient-tests.component.html',
  styleUrl: './patient-tests.component.scss',
  imports: [
    CommonModule, RowComponent, ColComponent, TextColorDirective, IconDirective,
    FormsModule, CardComponent, CardHeaderComponent, CardBodyComponent, TableDirective
  ]
})
export class PatientTestsComponent implements OnChanges {
  tests: any[] = [];
  filteredTests: any[] = [];
  uniqueTestTypes: string[] = [];

  totalTests: number = 0;
  selectedTestType: string = '';

  @Input() patient: any; // ✅ Receive patient from parent

  constructor(
    private testService: TestService,
    public constants: ConstantsService
  ) {
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['patient'] && this.patient && this.patient._id) {
      this.loadTests();
    }
  }

  loadTests() {
    let filter = '';

    if (this.patient._id) {
      filter += '&patient_id=' + this.patient._id;
    }

    this.testService.getTestTimeline(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.tests = response.data.records;
        this.totalTests = response.data.total;

        this.filteredTests = [...this.tests];

        // ✅ Extract unique test types for dropdown
        this.uniqueTestTypes = [...new Set(this.tests.map(test => test.name))];
      }
    });
  }

  filterTests() {
    if (this.selectedTestType) {
      this.filteredTests = this.tests.filter(test => test.name === this.selectedTestType);
    } else {
      this.filteredTests = [...this.tests]; // Reset to all tests if no filter is selected
    }
  }
}
