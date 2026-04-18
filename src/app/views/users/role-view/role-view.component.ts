import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IconDirective } from '@coreui/icons-angular';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';

import { RoleService } from '../../../services/role.service';
import { PermissionData } from '../interfaces/permission-data';
import { UtilityService } from '../../../services/utility.service';
import { ConstantsService } from '../../../services/constants.service';
import { ButtonDirective, RowComponent, ModalComponent, ModalHeaderComponent, ModalTitleDirective, ModalBodyComponent, ModalFooterComponent, CardComponent, CardHeaderComponent, CardBodyComponent, ColComponent, TableDirective } from '@coreui/angular';

@Component({
  selector: 'app-role-view',
  standalone: true,
  templateUrl: './role-view.component.html',
  styleUrl: './role-view.component.scss',
  imports: [
    CommonModule, FormsModule, ButtonDirective, RouterModule, RowComponent,
    IconDirective, ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent, RowComponent, CardComponent,
    CardHeaderComponent, CardBodyComponent, ColComponent, TableDirective
  ],
})
export class RoleViewComponent {
  _id: any;
  user: any = {};
  originalRole: any = {};

  modalBody: string = '';
  modalTitle: string = '';

  isEditing = false;
  isModalVisible: boolean = false;

  MODULES: any;
  dataSource: PermissionData[] = [];

  displayedColumns = ['module', 'read', 'write', 'remove'];

  sub: any;
  role: any;
  permissions: any = [];

  updating: boolean = false;
  dataLoaded: boolean = false;
  formSubmitted: boolean = false;
  permissionsFound: boolean = false;

  messageUpdated: string = '';
  title: string = 'Role Detail';

  baseURL: string = '/dashboard/users/roles/';
  table: any;
  paginator: any;

  /********************** Variables **************************/

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private roleService: RoleService,
    public constants: ConstantsService,
    public utilityService: UtilityService
  ) {
    this.MODULES = this.constants.MODULES;

    this.sub = this.route.params.subscribe((params) => {
      this._id = params['id'];
      this.view();
    });
  }

  /**
   * @function ngOnInit
   * @description Called when component is initialized
   */
  ngOnInit() {
  }

  applyFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.table.filterGlobal(input.value.trim().toLowerCase(), 'contains');
  }

  /**
   * Show view page for role
   */
  view() {
    this.messageUpdated = '';

    this.loadRecord().then(() => {
      this.setupPermissions();
    });
  }

  setupPermissions() {
    if (this.role.permissions) {
      this.preparePermissions(this.role.permissions);
      this.permissions.sort((a: any, b: any) => {
        const moduleA = a.module.toUpperCase();
        const moduleB = b.module.toUpperCase();
        return moduleA < moduleB ? -1 : moduleA > moduleB ? 1 : 0;
      });
    }
  }

  loadRecord() {
    let that = this;

    return new Promise((resolve, reject) => {
      this.roleService.find(this._id).subscribe((response: any) => {
        that.role = response.data;
        that.dataLoaded = true;

        // Save original values for canceling
        this.originalRole = { ...this.role };

        resolve(null);
      });
    });
  }

  /*
   *  Prepares permissions according to modules
   */
  preparePermissions(permissions: any) {
    if (permissions) {
      let n = 0;
      for (let key in this.constants.MODULES) {
        this.permissions[n] = {
          module: this.constants.MODULES[key].name,
          display_text: this.constants.MODULES[key].display_text,
          read: false,
          write: false,
          remove: false,
        };

        for (let i = 0; i < permissions.length; i++) {
          if (permissions[i].module.toLowerCase() == this.permissions[n].module.toLowerCase()) {
            this.permissions[n].read = permissions[i].read;
            this.permissions[n].write = permissions[i].write;
            this.permissions[n].remove = permissions[i].remove;
          }
        }

        n++;
      }
    }
  }

  assignPermissions() {
    this.permissions.forEach((permission: any) => {
      permission.is_assigned = false;

      this.role.rolePermissions.forEach((rolePermission: any) => {
        if (rolePermission.permission_id == permission.id) {
          permission.is_assigned = rolePermission.permission_value;
        }
      });
    });
  }

  update() {
    this.messageUpdated = 'Updating...';

    this.roleService.update(this.role._id, this.role).subscribe((response: any) => {
      this.isEditing = false;
      this.messageUpdated = 'Updated';

      setTimeout(() => {
        this.messageUpdated = '';
      }, this.constants.MESSAGE_DISPLAY_TIME);
    });
  }

  updatePermission(permission: any, type: string) {
    permission[type] = !permission[type];

    this.updatedRoleByPermission(permission.module, type, permission[type]);

    this.roleService.update(this.role._id, this.role).subscribe((response: any) => {
      /* Push data to notify user assigned component */
    });
  }

  updatedRoleByPermission(moduleName: string, type: string, status: boolean) {
    let found: boolean = false;

    this.role.permissions.forEach((permission: any) => {
      if (permission.module.toLowerCase() == moduleName.toLowerCase()) {
        found = true;
        permission[type] = status;
      }
    });

    // If role permission does not exist, add it
    if (!found) {
      let permission: any = {
        module: moduleName,
        read: false,
        write: false,
        remove: false,
      };

      permission[type] = status;

      this.role.permissions.push(permission);
    }
  }

  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.role = { ...this.originalRole }; // Restore original values
  }

  showRoles() {
    this.router.navigate([this.constants.NAVIGATE.ROLES]);
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }
}
