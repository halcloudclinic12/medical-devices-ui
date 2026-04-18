import { getStyle } from '@coreui/utils';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { IconDirective } from '@coreui/icons-angular';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { TemplateIdDirective, RowComponent, ColComponent, WidgetStatFComponent, FormModule } from '@coreui/angular';

@Component({
  selector: 'app-dashboard-numbers',
  standalone: true,
  templateUrl: './dashboard-numbers.component.html',
  styleUrl: './dashboard-numbers.component.scss',
  imports: [
    TemplateIdDirective, WidgetStatFComponent,
    RowComponent, ColComponent, ReactiveFormsModule,
    IconDirective, FormModule, CommonModule
  ]
})
export class DashboardNumbersComponent implements OnChanges {
  data: any[] = [];
  options: any[] = [];
  dataLoaded: boolean = false;

  @Input() summaryData: any;

  datasets = [
    [{
      label: 'My First dataset',
      backgroundColor: 'transparent',
      borderColor: 'rgba(255,255,255,.55)',
      pointBackgroundColor: getStyle('--cui-primary'),
      pointHoverBorderColor: getStyle('--cui-primary'),
      data: [65, 59, 84, 84, 51, 55, 40]
    }], [{
      label: 'My Second dataset',
      backgroundColor: 'transparent',
      borderColor: 'rgba(255,255,255,.55)',
      pointBackgroundColor: getStyle('--cui-info'),
      pointHoverBorderColor: getStyle('--cui-info'),
      data: [1, 18, 9, 17, 34, 22, 11]
    }], [{
      label: 'My Third dataset',
      backgroundColor: 'rgba(255,255,255,.2)',
      borderColor: 'rgba(255,255,255,.55)',
      pointBackgroundColor: getStyle('--cui-warning'),
      pointHoverBorderColor: getStyle('--cui-warning'),
      data: [78, 81, 80, 45, 34, 12, 40],
      fill: true
    }], [{
      label: 'My Fourth dataset',
      backgroundColor: 'rgba(255,255,255,.2)',
      borderColor: 'rgba(255,255,255,.55)',
      data: [78, 81, 80, 45, 34, 12, 40, 85, 65, 23, 12, 98, 34, 84, 67, 82],
      barPercentage: 0.7
    }]
  ];

  optionsDefault = {
    plugins: {
      legend: {
        display: false
      }
    },
    maintainAspectRatio: false,
    scales: {
      x: {
        border: {
          display: false,
        },
        grid: {
          display: false,
          drawBorder: false
        },
        ticks: {
          display: false
        }
      },
      y: {
        min: 30,
        max: 89,
        display: false,
        grid: {
          display: false
        },
        ticks: {
          display: false
        }
      }
    },
    elements: {
      line: {
        borderWidth: 1,
        tension: 0.4
      },
      point: {
        radius: 4,
        hitRadius: 10,
        hoverRadius: 4
      }
    }
  };

  labels = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
    'January',
    'February',
    'March',
    'April'
  ];

  chartOptions: any = {};
  summaryNumbers: any = {};

  constructor() {
    this.setData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['summaryData'] && changes['summaryData'].currentValue) {
      this.summaryData = changes['summaryData'].currentValue;
      this.setupSummary();
    }
  }

  setupSummary() {
    this.chartOptions = JSON.parse(JSON.stringify(this.optionsDefault));

    this.summaryNumbers.PATIENT = {
      COUNT: this.summaryData.patients?.total || 0,
      CHART: {
        labels: this.labels.slice(0, 7),
        datasets: [{
          label: 'Patients',
          backgroundColor: 'transparent',
          borderColor: 'rgba(255,255,255,.55)',
          pointBackgroundColor: getStyle('--cui-primary'),
          pointHoverBorderColor: getStyle('--cui-primary'),
          data: [65, 59, 84, 84, 51, 55, 40]
        }]
      },
      OPTIONS: JSON.parse(JSON.stringify(this.optionsDefault))
    };

    this.chartOptions = JSON.parse(JSON.stringify(this.optionsDefault));
    this.chartOptions.scales.y.min = -9;
    this.chartOptions.scales.y.max = 39;
    this.chartOptions.elements.line.tension = 0;

    this.summaryNumbers.TEST = {
      COUNT: this.summaryData.tests?.total || 0,
      CHART: {
        labels: this.labels.slice(0, 7),
        datasets: [{
          label: 'Tests',
          backgroundColor: 'transparent',
          borderColor: 'rgba(255,255,255,.55)',
          pointBackgroundColor: getStyle('--cui-primary'),
          pointHoverBorderColor: getStyle('--cui-primary'),
          data: [65, 59, 84, 84, 51, 55, 40]
        }]
      },
      OPTIONS: this.chartOptions
    };

    this.summaryNumbers.CUSTOMER = {
      COUNT: this.summaryData.total_customers || 0,
      CHART: {
        labels: this.labels.slice(0, 7),
        datasets: [{
          label: 'Customers',
          backgroundColor: 'transparent',
          borderColor: 'rgba(255,255,255,.55)',
          pointBackgroundColor: getStyle('--cui-primary'),
          pointHoverBorderColor: getStyle('--cui-primary'),
          data: [65, 59, 84, 84, 51, 55, 40]
        }]
      },
      OPTIONS: this.chartOptions
    };

    this.summaryNumbers.USER = {
      COUNT: this.summaryData.total_users || 0,
      CHART: {
        labels: this.labels.slice(0, 7),
        datasets: [{
          label: 'Users',
          backgroundColor: 'transparent',
          borderColor: 'rgba(255,255,255,.55)',
          pointBackgroundColor: getStyle('--cui-primary'),
          pointHoverBorderColor: getStyle('--cui-primary'),
          data: [65, 59, 84, 84, 51, 55, 40]
        }]
      },
      OPTIONS: this.chartOptions
    };

    this.dataLoaded = true;
  }

  setData() {
    for (let idx = 0; idx < 4; idx++) {
      this.data[idx] = {
        labels: idx < 3 ? this.labels.slice(0, 7) : this.labels,
        datasets: this.datasets[idx]
      };
    }
    this.setOptions();
  }

  setOptions() {
    for (let idx = 0; idx < 4; idx++) {
      const options = JSON.parse(JSON.stringify(this.optionsDefault));
      switch (idx) {
        case 0: {
          this.options.push(options);
          break;
        }
        case 1: {
          options.scales.y.min = -9;
          options.scales.y.max = 39;
          options.elements.line.tension = 0;
          this.options.push(options);
          break;
        }
        case 2: {
          options.scales.x = { display: false };
          options.scales.y = { display: false };
          options.elements.line.borderWidth = 2;
          options.elements.point.radius = 0;
          this.options.push(options);
          break;
        }
        case 3: {
          options.scales.x.grid = { display: false, drawTicks: false };
          options.scales.x.grid = { display: false, drawTicks: false, drawBorder: false };
          options.scales.y.min = undefined;
          options.scales.y.max = undefined;
          options.elements = {};
          this.options.push(options);
          break;
        }
      }
    }
  }
}
