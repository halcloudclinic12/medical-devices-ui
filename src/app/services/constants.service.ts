// src/app/services/constants.service.ts (or wherever appropriate)

import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' }) // ✅ auto-available app-wide
export class ConstantsService {
  readonly SERVER_ROOT_URL: string = `${environment.SERVER_ROOT_URL}`;

  readonly DEFAULT_PAGE_SIZE = 100;
  readonly MESSAGE_DISPLAY_TIME = 3000;
  readonly TOKEN_EXPIRE_IN = 3600; // In seconds

  readonly ROUTES = {
    API: 'api/v1/',
    ADMIN: 'admin',
    ROLES: 'roles',
    TESTS: 'tests',
    USERS: 'users',
    CITIES: 'cities',
    STATES: 'states',
    RECENT: 'recent',
    CLINICS: 'clinics',
    SUMMARY: 'summary',
    PATIENTS: 'patients',
    COUNTRIES: 'countries',
    CUSTOMERS: 'customers',
    DASHBOARD: 'dashboard',
    BASIC_TEST: 'test/basic',
    HBA1C_TEST: 'test/hba1c',
    LIPID_TEST: 'test/lipid',
    PARAMETERS: 'parameters',
    LOGIN: 'auth/user/login',
    LOGOUT: 'auth/user/logout',
    RESET_PASSWORD: 'reset-password',
  };

  readonly NAVIGATE = {
    DASHBOARD: 'dashboard',

    // Clinics
    CLINICS: 'dashboard/clinics',
    CLINIC_ADD: 'dashboard/clinics/add',
    CLINIC_VIEW: 'dashboard/clinics/view',

    // Customers
    CUSTOMERS: 'dashboard/customers',
    CUSTOMER_ADD: 'dashboard/customers/add',
    CUSTOMER_VIEW: 'dashboard/customers/view',

    // Users
    USERS: 'dashboard/users',
    USER_ADD: 'dashboard/users/add',
    USER_VIEW: 'dashboard/users/view',

    // Patients
    PATIENTS: 'dashboard/patients',
    PATIENT_VIEW: 'dashboard/patients/view',
    // Tests
    TESTS: 'dashboard/tests',

    // Parameters
    PARAMETERS: 'dashboard/parameters',

    // Cities
    CITIES: 'dashboard/cities',
    CITY_ADD: 'dashboard/cities/add',
    CITY_VIEW: 'dashboard/cities/view',

    // States
    STATES: 'dashboard/states',
    STATE_ADD: 'dashboard/states/add',
    STATE_VIEW: 'dashboard/states/view',

    // Countries
    COUNTRIES: 'dashboard/countries',
    COUNTRY_ADD: 'dashboard/countries/add',
    COUNTRY_VIEW: 'dashboard/countries/view',

    // Roles
    ROLES: 'dashboard/users/roles',
    ROLE_ADD: 'dashboard/users/roles/add',
    ROLE_VIEW: 'dashboard/users/roles/view'
  };

  readonly REQUEST_METHODS = {
    GET: 'get',
    PUT: 'put',
    POST: 'post',
    DELETE: 'delete'
  };

  readonly HTTP_STATUS = {
    OK: 200,
    ERROR: 500,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401
  };

  readonly USER_TYPES = {
    CUSTOMER: 'Customer',
    ADMIN: 'Administrator'
  };

  readonly MESSAGES = {
    ERRORS: {
      SERVER: 'Something went wrong',
      FILE_SIZE: 'Max allowed size is 2M',
      IMAGE_FORMAT: 'Invalid image format',
      PASSWORD_MISMATCH: 'Password and repeat password do not match'
    },
    SUCCESS: {
      UPDATE: 'Record updated successfully',
      FILE_UPLOADED: 'File uploaded successfully'
    }
  };

  readonly MODULES: any = {
    LOGS: { name: 'Logs', display_text: 'Logs' },
    ROLES: { name: 'Roles', display_text: 'Roles' },
    USERS: { name: 'Users', display_text: 'Users' },
    MANAGE: { name: 'Manage', display_text: 'Manage' },
    PATIENTS: { name: 'Patients', display_text: 'Patients' },
    CUSTOMERS: { name: 'Customers', display_text: 'Customers' },
    DASHBOARD: { name: 'Dashboard', display_text: 'Dashboard' },
    PERMISSIONS: { name: 'Permissions', display_text: 'Permissions' },
    SITE_MESSAGES: { name: 'SiteMessages', display_text: 'Site Messages' }
  };

  readonly TEST_TYPE = {
    BASIC: 'BASIC',
    HBA1C: 'HBA1C',
    LIPID: 'LIPID'
  };

  readonly MONTHS: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
}
