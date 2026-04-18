import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';

import { SessionService } from '../../services/session.service';
import { SummaryService } from '../../services/summary.service';
import { UtilityService } from '../../services/utility.service';
import { ConstantsService } from '../../services/constants.service';
import { CardBodyComponent, CardComponent, CardHeaderComponent, ColComponent, RowComponent } from '@coreui/angular';

import { IconInitDirective } from '../../directives/icon-init.directive';

import { DashboardNumbersComponent } from './dashboard-numbers/dashboard-numbers.component';
import { DashboardTrafficComponent } from './dashboard-traffic/dashboard-traffic.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  imports: [
    CommonModule, FormsModule, RowComponent, ColComponent,
    CardComponent, CardHeaderComponent, CardBodyComponent,
    DashboardNumbersComponent, DashboardTrafficComponent,
    IconDirective, IconInitDirective
  ]
})
export class DashboardComponent implements OnInit {
  filter: any;
  loggedUser: any;
  summaryData: any = null;
  ageGroups: any[] = [
    { key: "1-18", value: "1-18" },
    { key: "19-40", value: "19-40" },
    { key: "41-60", value: "41-60" },
    { key: "60-120", value: "60+" }
  ];

  constructor(
    public constants: ConstantsService,
    private sessionService: SessionService,
    private summaryService: SummaryService,
    private utilityService: UtilityService
  ) {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const formatDate = (date: Date): string => {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd}`;
    };

    this.filter = {
      gender: '',
      age_group: '',
      from_date: formatDate(firstDayOfMonth),
      to_date: formatDate(today)
    };

    this.loggedUser = this.sessionService.getLoggedUser();
  }

  ngOnInit(): void {
    this.loadDataSummary();
  }

  loadDataSummary() {
    const query = this.utilityService.objectToQueryString(this.filter, true);

    this.summaryService.loadDataSummary(query).subscribe((response: any) => {
      if (response?.data) {
        this.summaryData = response.data;
      }
    });
  }
}
