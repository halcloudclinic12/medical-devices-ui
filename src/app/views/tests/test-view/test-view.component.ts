import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { ColComponent, TextColorDirective, CardComponent, CardHeaderComponent, CardBodyComponent, ButtonDirective, RowComponent, ModalBodyComponent, ModalComponent, ModalFooterComponent, ModalHeaderComponent, ModalTitleDirective } from '@coreui/angular';

import { TestService } from '../../../services/test.service';
import { ClinicService } from '../../../services/clinic.service';
import { UtilityService } from '../../../services/utility.service';
import { ConstantsService } from '../../../services/constants.service';

import { LipidTestViewComponent } from './lipid-test-view/lipid-test-view.component';
import { BasicTestViewComponent } from './basic-test-view/basic-test-view.component';
import { Hba1cTestViewComponent } from './hba1c-test-view/hba1c-test-view.component';

@Component({
  selector: 'app-test-view',
  standalone: true,
  imports: [
    CommonModule, ColComponent, TextColorDirective, CardComponent,
    CardHeaderComponent, CardBodyComponent, ReactiveFormsModule,
    FormsModule, ButtonDirective, RouterModule, RowComponent,
    IconDirective, LipidTestViewComponent, BasicTestViewComponent,
    Hba1cTestViewComponent, RouterLink, ModalComponent, ModalHeaderComponent,
    ModalTitleDirective, ModalBodyComponent, ModalFooterComponent
  ],
  templateUrl: './test-view.component.html',
  styleUrl: './test-view.component.scss'
})
export class TestViewComponent implements OnInit {
  test: any = null;
  clinic: any = null;
  testId: string | null = null;
  backUrl: string | null = '/dashboard/tests';

  testLoaded: boolean = false;
  isBasicTest: boolean = false;
  isHba1cTest: boolean = false;
  isLipidTest: boolean = false;
  isModalVisible: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private testService: TestService,
    public constants: ConstantsService,
    private clinicService: ClinicService,
    private utilityService: UtilityService
  ) {
  }

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      if (params.get('backUrl')) {
        this.backUrl = params.get('backUrl');
      }
    });

    this.route.paramMap.subscribe(params => {
      if (params.get('id')) {
        this.testId = params.get('id');
        this.loadTest().then(() => {
          this.loadClinic();
        });
      }
    });
  }

  async loadTest() {
    if (this.testId) {
      return new Promise<void>((resolve) => {
        this.testService.find(this.testId).subscribe((response: any) => {
          if (response && response.data) {
            this.test = response.data;
            this.testLoaded = true;

            this.isBasicTest = this.test.test_type.toUpperCase() === this.constants.TEST_TYPE.BASIC.toUpperCase();
            this.isHba1cTest = this.test.test_type.toUpperCase() === this.constants.TEST_TYPE.HBA1C.toUpperCase();
            this.isLipidTest = this.test.test_type.toUpperCase() === this.constants.TEST_TYPE.LIPID.toUpperCase();

            resolve();
          }
        });
      });
    }
  }

  async loadClinic() {
    return new Promise<void>((resolve) => {
      this.clinicService.find(this.test.clinic_id).subscribe((response: any) => {
        if (response && response.data) {
          this.clinic = response.data;
          this.testLoaded = true;

          resolve();
        }
      });
    });
  }


  downloadPdf(test: any) {
    this.testService.downloadPdf(test._id, test.test_type)?.subscribe({
      next: (response: any) => {
        if (!response || !response.body) {
          alert('Failed to download PDF.');
          return;
        }

        const blob = response.body;

        // Check if it's actually a valid PDF by reading first few bytes
        blob.slice(0, 20).arrayBuffer().then((buffer: ArrayBuffer) => {
          const bytes = new Uint8Array(buffer);
          const header = String.fromCharCode(...bytes.slice(0, 5));

          if (!header.startsWith('%PDF')) {
            // Try to read as text to see what we got
            blob.text().then((text: string) => {
              console.error('📝 Response content (first 500 chars):', text.substring(0, 500));
            });
          }
        });

        const blobUrl = window.URL.createObjectURL(blob); // ✅ Create a Blob URL

        // Create an <a> element and trigger a download
        const a = document.createElement('a');
        a.href = blobUrl;
        const formattedDate = this.utilityService.formatDate(test.created_at).replace(/[-: ]/g, '');
        a.download = `${test.test_type.toLowerCase()}-test_${formattedDate}.pdf`; //
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        // Cleanup: Revoke Blob URL
        window.URL.revokeObjectURL(blobUrl);
      },
      error: (error) => {
        alert('Failed to download the PDF. Please try again.');
      }
    });
  }

  showTests() {
    this.router.navigate([this.backUrl]);
  }

  closeModal() {
    this.isModalVisible = false;
  }

  handleModalToggle(event: boolean) {
    this.isModalVisible = event;
  }

  showModal() {
    this.isModalVisible = true;
  }
}
