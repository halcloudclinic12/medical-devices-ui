import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import {
  ColComponent, TextColorDirective, CardComponent, CardHeaderComponent,
  CardBodyComponent, FormDirective, FormLabelDirective, FormControlDirective,
  ButtonDirective, NavItemComponent, NavComponent, NavLinkDirective, RoundedDirective,
  TabContentComponent, TabContentRefDirective, TabPaneComponent, RowComponent,
  FormCheckComponent, FormCheckInputDirective, FormCheckLabelDirective
} from '@coreui/angular';

import { PatientService } from '../../../services/patient.service';
import { UtilityService } from '../../../services/utility.service';
import { ConstantsService } from '../../../services/constants.service';
import { TestPatientTimelineComponent } from '../../tests/test-patient-timeline/test-patient-timeline.component';

@Component({
  selector: 'app-patient-view',
  standalone: true,
  templateUrl: './patient-view.component.html',
  styleUrl: './patient-view.component.scss',
  imports: [
    TestPatientTimelineComponent,
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, FormDirective, FormLabelDirective, FormControlDirective,
    ButtonDirective, NavLinkDirective, NavItemComponent, NavComponent,
    TabContentComponent, TabContentRefDirective, TabPaneComponent,
    IconDirective, RoundedDirective, RowComponent,
    FormCheckComponent, FormCheckInputDirective, FormCheckLabelDirective
  ]
})
export class PatientViewComponent implements OnInit {
  patientId: any;
  isEditing = false;

  patient: any = {};
  originalPatient: any = {};

  backUrl: string = 'patients/view/';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public constants: ConstantsService,
    private patientService: PatientService
  ) {
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.patientId = params.get('id') ?? '';
    });

    this.loadPatient();
  }

  loadPatient() {
    if (this.patientId) {
      this.patientService.find(this.patientId).subscribe((response: any) => {
        if (response && response.data) {
          this.patient = response.data;

          if (!this.patient.name) {
            this.patient.name = this.patient.first_name + (this.patient.last_name ? ' ' + this.patient.last_name : '');
          }

          this.patient.date_of_birth = this.patient.date_of_birth
            ? new Date(this.patient.date_of_birth).toISOString().split('T')[0]
            : '';

          this.originalPatient = { ...this.patient };
        }
      });
    }
  }

  updatePatient() {
    if (!this.patient._id) {
      return;
    }

    const updateData = {
      name: this.patient.name,
      email: this.patient.email,
      gender: this.patient.gender,
      mobile: this.patient.mobile.toString(),
      date_of_birth: this.patient.date_of_birth
    };

    this.patientService.update(this.patient._id, updateData).subscribe((response: any) => {
      alert('Patient updated successfully!');
      this.isEditing = false;
    }, (error) => {
      alert('Failed to update patient.');
    });
  }

  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.patient = { ...this.originalPatient }; // Restore original values
  }

  showPatients() {
    this.router.navigate(['/patients']);
  }
}
