import { CommonModule } from '@angular/common';
import { IconDirective } from '@coreui/icons-angular';
import { RowComponent, ColComponent } from '@coreui/angular';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';

import { TestService } from '../../../services/test.service';
import { UtilityService } from '../../../services/utility.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  standalone: true,
  selector: 'test-patient-timeline',
  templateUrl: './test-patient-timeline.component.html',
  styleUrl: './test-patient-timeline.component.scss',
  imports: [
    FormsModule, ReactiveFormsModule, CommonModule, RouterModule, FormsModule,
    RowComponent, ColComponent, IconDirective
  ]
})
export class TestPatientTimelineComponent implements OnInit, OnChanges {
  @Input() backUrl: string = '/patients';
  @Input() patientId: string | null = null;

  tests: any[] = [];
  totalTests: number = 0;

  searchQuery: string = ''; // ✅ Filter input
  sortColumn: string = ''; // ✅ Column to sort by
  testsFound: boolean = false;
  sortDirection: boolean = true; // Sort Ascending (true) or Descending (false)

  public testTypeRadioGroup = new FormGroup({
    testType: new FormControl('Basic')
  });

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private testService: TestService,
    public constants: ConstantsService,
    private utilityService: UtilityService
  ) {
  }

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      if (params.get('backUrl')) {
        this.backUrl = params.get('backUrl') ?? '/patients';
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['patientId']) {
      this.patientId = changes['patientId'].currentValue;

      if (this.patientId) {
        this.loadTests();
      }
    }
  }

  loadTests() {
    let filter = '';

    if (this.patientId) {
      filter += '&patient_id=' + this.patientId;
    }

    this.testService.getTestTimeline(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.tests = response.data.records;
        this.totalTests = response.data.total;
        this.testsFound = this.totalTests > 0;
      }
    });
  }

  setTestType(value: string): void {
    this.testTypeRadioGroup.setValue({ testType: value });
  }

  // ✅ Filter Function
  get filteredTests() {
    return this.tests
      .filter(test => {
        const formattedDate = this.utilityService.formatDate(test.created_at);
        return (
          test.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          test.patient.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          formattedDate.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          test.patient.mobile.includes(this.searchQuery)
        );
      })
      .sort((a, b) => this.sortFunction(a, b));
  }

  // ✅ Sorting Function
  sortFunction(a: any, b: any) {
    if (!this.sortColumn) return 0;
    const aValue = this.sortColumn.includes('.') ? this.deepValue(a, this.sortColumn) : a[this.sortColumn];
    const bValue = this.sortColumn.includes('.') ? this.deepValue(b, this.sortColumn) : b[this.sortColumn];

    return (this.sortDirection ? 1 : -1) * (aValue > bValue ? 1 : -1);
  }

  // ✅ Extracts Nested Values for Sorting
  deepValue(obj: any, path: string) {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  // ✅ Handles Sorting Clicks
  sortTable(column: string) {
    this.sortDirection = this.sortColumn === column ? !this.sortDirection : true;
    this.sortColumn = column;
  }

  showTestDetail(test: any) {
    this.router.navigate(
      ['/dashboard/tests/view/' + test._id],
      { queryParams: { backUrl: '/dashboard/patients/view/' + this.patientId, testType: test.name } }
    );
  }

  downloadPdf(test: any) {
    this.testService.downloadPdf(test._id, test.test_type)?.subscribe({
      next: (response: any) => { // ✅ Explicitly type response
        if (!response || !response.body) {
          console.error('No response received for PDF download.');
          alert('Failed to download PDF.');
          return;
        }

        const blob = response.body; // ✅ Get Blob from response body
        const blobUrl = window.URL.createObjectURL(blob); // ✅ Create a Blob URL

        // ✅ Create an <a> element and trigger a download
        const a = document.createElement('a');
        a.href = blobUrl;
        // extract date time from test.created_at in format YYYYMMDD_HHMMSS
        const formattedDate = this.utilityService.formatDate(test.created_at).replace(/[-: ]/g, '');
        a.download = `${test.test_type.toLowerCase()}-test_${formattedDate}.pdf`; //
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        // ✅ Cleanup: Revoke Blob URL
        window.URL.revokeObjectURL(blobUrl);
      },
      error: (error) => {
        console.error('Error downloading PDF:', error);
        alert('Failed to download the PDF. Please try again.');
      }
    });
  }

  goBack() {
    this.router.navigate([this.backUrl]);
  }
}
