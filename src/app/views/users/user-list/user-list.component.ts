import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import {
  RowComponent, ColComponent, TextColorDirective, CardComponent,
  CardHeaderComponent, CardBodyComponent, TableDirective, ButtonDirective
} from '@coreui/angular';

import { UserService } from '../../../services/user.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'user-list',
  standalone: true,
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
  imports: [
    CommonModule, RouterModule, FormsModule, RowComponent, ColComponent,
    TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, IconDirective, ButtonDirective
  ]
})
export class UserListComponent implements OnInit {
  users: any[] = [];
  totalUsers: number = 0;
  usersFound: boolean = false;

  constructor(
    private router: Router,
    private userService: UserService,
    public constants: ConstantsService
  ) {
  }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    let filter: string = 'page_number=1&page_size=100';

    this.userService.records(filter).subscribe((response: any) => {
      if (response && response.data) {
        this.users = response.data.records;
        this.totalUsers = response.data.total;

        this.usersFound = this.users && this.users.length > 0;

        this.setupUserData();
      }
    });
  }

  setupUserData() {
    this.users.forEach((user) => {
      user.name = user.first_name + (user.last_name ? ' ' + user.last_name : '');
    });
  }

  addUser() {
    this.router.navigate([this.constants.NAVIGATE.USER_ADD]);
  }
}
