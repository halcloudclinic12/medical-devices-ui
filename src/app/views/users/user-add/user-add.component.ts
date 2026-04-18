import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import {
  ColComponent, TextColorDirective, CardComponent, CardHeaderComponent,
  CardBodyComponent, FormDirective, FormLabelDirective, FormControlDirective,
  ButtonDirective, RowComponent, ModalBodyComponent, ModalComponent, ModalFooterComponent,
  ModalHeaderComponent, ModalTitleDirective
} from '@coreui/angular';

import { UserService } from '../../../services/user.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'app-user-add',
  standalone: true,
  templateUrl: './user-add.component.html',
  styleUrl: './user-add.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class UserAddComponent {
  _id: any;
  user: any = {};

  modalBody: string = '';
  modalTitle: string = '';

  isModalVisible: boolean = false;

  originalUser: any = {}; // ✅ Store original values

  constructor(
    private router: Router,
    private userService: UserService,
    private constants: ConstantsService
  ) {
  }

  saveUser() {
    const saveData = {
      is_user: true,
      email: this.user.email,
      mobile: this.user.mobile,
      gender: this.user.gender,
      last_name: this.user.last_name,
      first_name: this.user.first_name,
    };

    this.userService.save(saveData).subscribe((response: any) => {
      if (response?.data?.success === false) {
        this.modalTitle = 'Failed';
        this.modalBody = response.data.message || 'Failed to add user.';
      } else {
        this.user = {};
        this.modalTitle = 'Success';
        this.modalBody = 'User added successfully.';
      }
      this.isModalVisible = true;
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to add user.';
      this.isModalVisible = true;
    });
  }

  showUsers() {
    this.router.navigate([this.constants.NAVIGATE.USERS]);
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }
}
