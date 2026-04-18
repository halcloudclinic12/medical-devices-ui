import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RowComponent, ColComponent, TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent, TableDirective } from '@coreui/angular';

import { CityService } from '../../../services/city.service';
import { TestService } from '../../../services/test.service';
import { UserService } from '../../../services/user.service';
import { StateService } from '../../../services/state.service';
import { CountryService } from '../../../services/country.service';
import { GenericService } from '../../../services/generic-service';
import { SessionService } from '../../../services/session.service';
import { UtilityService } from '../../../services/utility.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  standalone: true,
  selector: 'test-list',
  styleUrl: './test-list.component.scss',
  templateUrl: './test-list.component.html',
  imports: [
    FormsModule, ReactiveFormsModule, CommonModule, RouterModule, FormsModule,
    RowComponent, ColComponent, TextColorDirective, CardComponent, CardHeaderComponent,
    CardBodyComponent, TableDirective, IconDirective
  ]
})
export class TestListComponent implements OnInit {
  testTypes: string[];

  city_id: string = '';
  state_id: string = '';
  testType: string = '';
  country_id: string = '';
  sortColumn: string = '';
  customer_id: string = '';
  searchQuery: string = '';

  customer: any;

  tests: any[] = [];
  cities: any[] = [];
  states: any[] = [];
  clinics: any[] = [];
  countries: any[] = [];
  customers: any[] = [];

  countryMap: any = {};

  pageSize: number;
  totalTests: number = 0;
  pageNumber: number = 1;
  totalClinics: number = 0;

  isActive: boolean = true;
  isCustomer: boolean = false;
  testsFound: boolean = false;
  citiesFound: boolean = false;
  statesFound: boolean = false;
  sortDirection: boolean = true;
  clinicsFound: boolean = false;
  countriesFound: boolean = false;
  customersFound: boolean = false;

  public testTypeRadioGroup = new FormGroup({
    testType: new FormControl('Basic')
  });

  constructor(
    private cityService: CityService,
    private testService: TestService,
    private userService: UserService,
    public constants: ConstantsService,
    private stateService: StateService,
    private countryService: CountryService,
    private genericService: GenericService,
    private sessionService: SessionService,
    private utilityService: UtilityService
  ) {
    this.pageSize = this.constants.DEFAULT_PAGE_SIZE;

    this.testTypes = [this.constants.TEST_TYPE.BASIC, this.constants.TEST_TYPE.HBA1C, this.constants.TEST_TYPE.LIPID];

    this.loadCustomers();
    this.loadCountries();

    this.testTypes = this.testTypes.map((testType: string) =>
      testType.charAt(0).toUpperCase() + testType.slice(1).toLowerCase()
    );

    let user = this.sessionService.getLoggedUser();
    if (user) {
      this.isCustomer = this.genericService.isCustomer(user);

      // If administrator is looged in, load all customers
      if (!this.isCustomer) {
        this.loadCustomers();
      }
    }
  }

  ngOnInit() {
    this.loadTests();
  }

  loadCustomers() {
    this.userService.getCustomers().subscribe((response: any) => {
      if (response && response.data) {
        this.customers = response.data.records;
        this.customersFound = this.customers && this.customers.length > 0;

        if (this.customers.length > 0) {
          for (const customer of this.customers) {
            customer.name = `${customer.first_name} ${customer.last_name}`;
          }
        }
      }
    });
  }

  loadTests() {
    let filter = '';

    let testType: string | null = null;
    if (this.testType && this.testType.trim().length > 0) {
      testType = this.testType.trim().toLowerCase();
      filter += '&test_type=' + testType;
    }

    if (this.customer_id && this.customer_id.trim().length > 0) {
      filter += '&customer_id=' + this.customer_id;
    }

    if (this.country_id && this.country_id.trim().length > 0) {
      filter += '&country_id=' + this.country_id;
    }

    if (this.state_id && this.state_id.trim().length > 0) {
      filter += '&state_id=' + this.state_id;
    }

    if (this.city_id && this.city_id.trim().length > 0) {
      filter += '&city_id=' + this.city_id;
    }

    this.testService.getTestTimeline(filter, this.pageNumber, this.pageSize).subscribe((response: any) => {
      if (response && response.data) {
        this.tests = response.data.records;
        this.totalTests = response.data.total;
        this.testsFound = this.tests && this.tests.length > 0;

        this.setupTestData();
      }
    });
  }

  setupTestData() {
    for (let test of this.tests) {
      if (test.patient) {
        test.patient.name = test.patient.first_name + ' ' + test.patient.last_name;
      }
    }
  }

  loadCountries() {
    let filter: string = 'page_number=1&page_size=100';

    this.countryService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.country_id = '';
        this.countries = response.data.records;
        this.countriesFound = this.countries && this.countries.length > 0;
      }
    });
  }

  loadStatesAndCities() {
    this.city_id = '';
    this.state_id = '';

    this.loadStates();
    this.loadCities();
  }

  loadStates() {
    this.clinics = [];
    this.clinicsFound = false;
    let filter: string = 'page_number=1&page_size=100&country_id=' + this.country_id;

    this.stateService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.state_id = '';
        this.states = response.data.records;
        this.statesFound = this.states && this.states.length > 0;
      }
    });
  }

  loadCities() {
    this.cities = [];
    this.clinics = [];
    this.city_id = '';
    this.clinicsFound = false;
    let filter: string = 'page_number=1&page_size=100';

    if (this.state_id && this.state_id.trim().length > 0) {
      filter += '&state_id=' + this.state_id;
    }
    if (this.country_id && this.country_id.trim().length > 0) {
      filter += '&country_id=' + this.country_id;
    }

    this.cityService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.city_id = '';
        this.cities = response.data.records;
        this.citiesFound = this.cities && this.cities.length > 0;
      }
    });
  }

  setTestType(value: string): void {
    this.testTypeRadioGroup.setValue({ testType: value });
  }

  // Filter Function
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

  // Sorting Function
  sortFunction(a: any, b: any) {
    if (!this.sortColumn) return 0;
    const aValue = this.sortColumn.includes('.') ? this.deepValue(a, this.sortColumn) : a[this.sortColumn];
    const bValue = this.sortColumn.includes('.') ? this.deepValue(b, this.sortColumn) : b[this.sortColumn];

    return (this.sortDirection ? 1 : -1) * (aValue > bValue ? 1 : -1);
  }

  // Extracts Nested Values for Sorting
  deepValue(obj: any, path: string) {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }


  // Handles Sorting Clicks
  sortTable(column: string) {
    this.sortDirection = this.sortColumn === column ? !this.sortDirection : true;
    this.sortColumn = column;
  }

  downloadPdf(test: any) {
    this.testService.downloadPdf(test._id, test.test_type)?.subscribe({
      next: (response: any) => {
        if (!response) {
          alert('Failed to download PDF.');
          return;
        }

        const blob = response.body;
        const contentDisposition = response.headers.get('Content-Disposition');

        let fileName = 'default.pdf';
        if (contentDisposition) {
          const match = contentDisposition.match(/filename="?([^"]+)"?/);
          if (match?.[1]) {
            fileName = match[1];
          }
        }

        const blobUrl = window.URL.createObjectURL(blob); // Create a Blob URL

        // Create an <a> element and trigger a download
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = fileName; // Suggested filename
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        // Cleanup: Revoke Blob URL
        window.URL.revokeObjectURL(blobUrl);
      },
      error: (error) => {
        console.error('Error downloading PDF:', error);
        alert('Failed to download the PDF. Please try again.');
      }
    });
  }

  sendPdf(test: any) {
    this.testService.sendPdf(test._id, test.test_type).subscribe((response: any) => {

    });
  }
}
