import { ReactiveFormsModule } from '@angular/forms';
import { IconDirective } from '@coreui/icons-angular';
import { ChartConfiguration, ChartType } from 'chart.js';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { TextColorDirective, CardComponent, CardBodyComponent, RowComponent, ColComponent, ButtonDirective, ButtonGroupComponent, FormCheckLabelDirective, CardFooterComponent, GutterDirective, ProgressBarDirective, ProgressComponent } from '@coreui/angular';

import { DashboardTrafficChartComponent } from './dashboard-traffic-chart/dashboard-traffic-chart.component';

@Component({
  standalone: true,
  selector: 'app-dashboard-traffic',
  styleUrl: './dashboard-traffic.component.scss',
  templateUrl: './dashboard-traffic.component.html',
  imports: [
    TextColorDirective, CardComponent, CardBodyComponent, RowComponent, ColComponent, ButtonDirective,
    IconDirective, ReactiveFormsModule, ButtonGroupComponent, FormCheckLabelDirective,
    DashboardTrafficChartComponent
  ]
})
export class DashboardTrafficComponent implements OnChanges {
  testData: any;
  patientData: any;
  basicTestData: any;
  hba1cTestData: any;
  lipidTestData: any;
  testsTitle = 'Tests';
  patientsTitle = 'Patients';

  @Input() filter: any;
  @Input() summaryData: any;

  chartType: ChartType = 'line';
  chartData: ChartConfiguration['data'] = { labels: [], datasets: [] };
  chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      }
    },
    scales: {
      x: {
        ticks: { color: '#666' },
        grid: { display: false }
      },
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
        grid: { color: '#ddd' }
      }
    }
  };

  testsSummaryData: any;
  patientsSummaryData: any;
  dataLoaded: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['summaryData'];

    if (change?.currentValue) {
      this.summaryData = change.currentValue;
      this.setupData();
    }
  }

  private setupData() {
    // Create new object references with deep copies to trigger change detection in child components
    this.testData = this.summaryData?.tests ? JSON.parse(JSON.stringify(this.summaryData.tests)) : null;
    this.patientData = this.summaryData?.patients ? JSON.parse(JSON.stringify(this.summaryData.patients)) : null;
    this.basicTestData = this.summaryData?.basic_tests ? JSON.parse(JSON.stringify(this.summaryData.basic_tests)) : null;
    this.hba1cTestData = this.summaryData?.hba1c_tests ? JSON.parse(JSON.stringify(this.summaryData.hba1c_tests)) : null;
    this.lipidTestData = this.summaryData?.lipid_tests ? JSON.parse(JSON.stringify(this.summaryData.lipid_tests)) : null;
  }
}
