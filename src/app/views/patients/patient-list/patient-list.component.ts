import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import { RowComponent, ColComponent, TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent, TableDirective } from '@coreui/angular';

import { CityService } from '../../../services/city.service';
import { StateService } from '../../../services/state.service';
import { ClinicService } from '../../../services/clinic.service';
import { PatientService } from '../../../services/patient.service';
import { SessionService } from '../../../services/session.service';
import { CountryService } from '../../../services/country.service';
import { CustomerService } from '../../../services/customer.service';
import { GenericService } from '../../../services/generic-service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'patient-list',
  standalone: true,
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.scss',
  imports: [
    CommonModule, RouterModule, FormsModule, RowComponent, ColComponent,
    TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, IconDirective
  ]
})
export class PatientListComponent implements OnInit {
  // Make Math available in template
  Math = Math;

  city_id: string = '';
  message: string = '';
  state_id: string = '';
  clinic_id: string = '';
  country_id: string = '';
  customer_id: string = '';
  searchQuery: string = '';
  gender: string = '';
  age_group: string = '';
  start_date: string = '';
  end_date: string = '';

  customer: any;

  cities: any[] = [];
  states: any[] = [];
  clinics: any[] = [];
  genders: any[] = [];
  patients: any[] = [];
  countries: any[] = [];
  customers: any[] = [];
  ageGroups: any[] = [];
  allPatients: any[] = [];          // Store unfiltered patients for local filtering
  paginatedPatients: any[] = [];

  countryMap: any = {};

  totalClinics: number = 0;
  totalPatients: number = 0;

  // Pagination properties
  currentPage: number = 1;
  pageSize: number = 10;
  pageSizeOptions: number[] = [10, 25, 50];

  // Sorting properties
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  isActive: boolean = true;
  isCustomer: boolean = false;
  citiesFound: boolean = false;
  statesFound: boolean = false;
  clinicsFound: boolean = false;
  patientsFound: boolean = false;
  countriesFound: boolean = false;
  customersFound: boolean = false;

  constructor(
    private router: Router,
    private cityService: CityService,
    public constants: ConstantsService,
    private stateService: StateService,
    private clinicService: ClinicService,
    private countryService: CountryService,
    private genericService: GenericService,
    private patientService: PatientService,
    private sessionService: SessionService,
    private customerService: CustomerService,
  ) {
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
    this.initializeDateFilters();
    this.loadCountries();
    this.loadRecentPatients();
    this.loadGenders();
    this.loadAgeGroups();
  }

  initializeDateFilters() {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // Format dates as YYYY-MM-DD for input type="date"
    // Browser input displays in local timezone, but we send as simple date string
    this.start_date = this.formatDate(firstDayOfMonth);
    this.end_date = this.formatDate(today);
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  loadRecentPatients() {
    this.message = 'Recent patients : ';
    let filter = '';

    if (this.start_date) {
      filter += (filter ? '&' : '') + 'start_date=' + this.start_date;
    }
    if (this.end_date) {
      filter += (filter ? '&' : '') + 'end_date=' + this.end_date;
    }

    this.patientService.getRecentPatients(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.patients = response.data.records;
        this.allPatients = [...response.data.records]; // Store unfiltered data
        this.totalPatients = response.data.total;
        this.patientsFound = this.patients.length > 0;
        this.setupPatientNames();
        this.currentPage = 1; // Reset to first page
        this.applySorting();
        this.applyPagination();
      }
    });
  }

  loadCustomers() {
    let filter: string = 'page_number=1&page_size=100&is_active=true';

    this.customerService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.customers = response.data.records;
        this.customersFound = this.customers && this.customers.length > 0;

        if (this.customers.length > 0) {
          this.customers.forEach((customer) => {
            customer.name = customer.first_name + (customer.last_name ? ' ' + customer.last_name : '');
          });
        }
      }
    });
  }

  loadPatients() {
    let pageNumber = 1;
    let pageSize = this.constants.DEFAULT_PAGE_SIZE;

    let filter: any = 'page_number=' + pageNumber + '&page_size=' + pageSize;

    if (this.searchQuery && this.searchQuery.trim().length > 0) {
      filter += '&search=' + this.searchQuery;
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
    if (this.clinic_id && this.clinic_id.trim().length > 0) {
      filter += '&clinic_id=' + this.clinic_id;
    }
    if (this.gender && this.gender.trim().length > 0) {
      filter += '&gender=' + this.gender;
    }
    if (this.age_group && this.age_group.trim().length > 0) {
      filter += '&age_group=' + this.age_group;
    }
    if (this.start_date) {
      filter += '&start_date=' + this.start_date;
    }
    if (this.end_date) {
      filter += '&end_date=' + this.end_date;
    }

    this.patients = [];
    this.totalPatients = 0;
    this.patientsFound = false;

    this.message = 'Patients Loaded : ';

    this.patientService.records(filter).subscribe((response: any) => {
      if (response && response.data && response.data.records) {
        this.patients = response.data.records;
        this.allPatients = [...response.data.records]; // Store unfiltered data
        this.totalPatients = response.data.total;
        this.patientsFound = response.data.records.length > 0;
        this.setupPatientNames();
        this.currentPage = 1; // Reset to first page
        this.applySorting();
        this.applyPagination();
      }
    });
  }

  setupPatientNames() {
    this.patients.forEach((patient) => {
      if (!patient.name) {
        patient.name = patient.first_name + (patient.last_name ? ' ' + patient.last_name : '');
      }
    });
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

  loadClinics() {
    this.clinics = [];
    this.clinic_id = '';
    this.clinicsFound = false;
    let filter: string = 'page_number=1&page_size=100';

    if (this.city_id && this.city_id.trim().length > 0) {
      filter += '&city_id=' + this.city_id;
    }

    this.clinicService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.clinics = response.data.records;
        this.clinicsFound = this.clinics && this.clinics.length > 0;
      }
    });
  }

  viewPatient(patient_id: string) {
    this.router.navigate(['/dashboard', 'patients', 'view', patient_id], {
      queryParams: { backUrl: '/patients' }
    });
  }

  handleSearchEnter(event: any) {
    if (event.key === 'Enter') {
      // On Enter, fetch data from server
      this.loadPatients();
    } else {
      // On typing, filter locally
      this.filterPatientsLocally();
    }
  }

  filterPatientsLocally() {
    if (!this.searchQuery || this.searchQuery.trim().length === 0) {
      // If search is empty, show all patients
      this.patients = [...this.allPatients];
    } else {
      // Filter patients based on search query
      const query = this.searchQuery.toLowerCase().trim();
      this.patients = this.allPatients.filter((patient) => {
        return (
          patient.name?.toLowerCase().includes(query) ||
          patient.first_name?.toLowerCase().includes(query) ||
          patient.last_name?.toLowerCase().includes(query) ||
          patient.mobile?.toLowerCase().includes(query) ||
          patient.gender?.toLowerCase().includes(query)
        );
      });
    }
    // Apply sorting and pagination after filtering
    this.applySorting();
    this.applyPagination();
  }

  sortByColumn(column: string) {
    if (this.sortColumn === column) {
      // Toggle sort direction if clicking the same column
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      // Set new column and default to ascending
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.applySorting();
    this.applyPagination();
  }

  applySorting() {
    if (!this.sortColumn) {
      return;
    }

    this.patients.sort((a, b) => {
      let aValue = a[this.sortColumn];
      let bValue = b[this.sortColumn];

      // Handle null/undefined values
      if (aValue == null) aValue = '';
      if (bValue == null) bValue = '';

      // Convert to lowercase for case-insensitive comparison
      if (typeof aValue === 'string') aValue = aValue.toLowerCase();
      if (typeof bValue === 'string') bValue = bValue.toLowerCase();

      if (aValue < bValue) {
        return this.sortDirection === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return this.sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  applyPagination() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedPatients = this.patients.slice(startIndex, endIndex);
  }

  onPageSizeChange() {
    this.currentPage = 1; // Reset to first page when page size changes
    this.applyPagination();
  }

  onPageChange(page: number) {
    this.currentPage = page;
    this.applyPagination();
  }

  get totalPages(): number {
    return Math.ceil(this.patients.length / this.pageSize);
  }

  get pages(): number[] {
    const pages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  loadGenders() {
    this.genders = [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' }
    ];
  }

  loadAgeGroups() {
    this.ageGroups = [
      { value: '1-18', label: 'Child (1-18)' },
      { value: '19-40', label: 'Young Adult (19-40)' },
      { value: '41-60', label: 'Adult (41-60)' },
      { value: '61-120', label: 'Senior (61+)' }
    ];
  }
}
