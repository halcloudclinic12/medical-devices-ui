import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  ColComponent, TextColorDirective, CardComponent, CardHeaderComponent,
  CardBodyComponent, FormDirective, FormLabelDirective, FormControlDirective,
  ButtonDirective, RowComponent, ModalBodyComponent, ModalComponent, ModalFooterComponent,
  ModalHeaderComponent, ModalTitleDirective
} from '@coreui/angular';

import { UserService } from '../../../services/user.service';
import { ConstantsService } from '../../../services/constants.service';

@Component({
  selector: 'app-user-view',
  standalone: true,
  templateUrl: './user-view.component.html',
  styleUrl: './user-view.component.scss',
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, RouterModule, RowComponent, IconDirective,
    ModalComponent, ModalHeaderComponent, ModalTitleDirective,
    ModalBodyComponent, ModalFooterComponent
  ]
})
export class UserViewComponent implements OnInit {
  _id: any;

  modalBody: string = '';
  modalTitle: string = '';

  isEditing = false;
  isModalVisible: boolean = false;

  user: any = {};
  originalUser: any = {};

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private userService: UserService,
    public constants: ConstantsService
  ) {
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this._id = params.get('id');
      this.loadUser();
    });
  }

  loadUser() {
    if (this._id) {
      this.userService.find(this._id).subscribe((response: any) => {
        if (response && response.data) {
          this.user = response.data;

          this.user.date_of_birth = this.user.date_of_birth
            ? new Date(this.user.date_of_birth).toISOString().split('T')[0]
            : '';

          // Save original values for canceling
          this.originalUser = { ...this.user };
        }
      });
    }
  }

  updateUser() {
    if (!this.user._id) {
      return;
    }

    const updateData = {
      email: this.user.email,
      gender: this.user.gender,
      last_name: this.user.last_name,
      first_name: this.user.first_name,
      mobile: this.user.mobile?.toString(),
      date_of_birth: this.user.date_of_birth
    };

    this.userService.update(this.user._id, updateData).subscribe((response: any) => {
      this.isEditing = false;
      this.isModalVisible = true;
      this.modalTitle = 'Success';
      this.modalBody = 'User updated successfully!';
    }, (error) => {
      this.modalTitle = 'Error';
      this.modalBody = 'Failed to update user.';
      this.isModalVisible = true;
    });
  }

  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.user = { ...this.originalUser }; // Restore original values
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
