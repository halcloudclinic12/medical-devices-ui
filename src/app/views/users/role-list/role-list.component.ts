import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { RowComponent, ColComponent, TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent, TableDirective } from '@coreui/angular';

import { RoleService } from '../../../services/role.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'role-list',
  standalone: true,
  templateUrl: './role-list.component.html',
  styleUrl: './role-list.component.scss',
  imports: [
    CommonModule, RouterModule, FormsModule, RowComponent, ColComponent,
    TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, IconDirective
  ]
})
export class RoleListComponent implements OnInit {
  roles: any[] = [];
  totalRoles: number = 0;

  constructor(
    private roleService: RoleService,
    public constants: ConstantsService
  ) {
  }

  ngOnInit() {
    this.loadRoles();
  }

  loadRoles() {
    let filter: string = 'page_number=1&page_size=100';

    this.roleService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.roles = response.data.records;
        this.totalRoles = response.data.total;
      }
    });
  }
}
