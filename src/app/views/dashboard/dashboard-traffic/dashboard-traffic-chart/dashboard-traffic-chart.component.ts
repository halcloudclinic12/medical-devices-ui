import { ChartjsComponent } from '@coreui/angular-chartjs';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ButtonDirective, ButtonGroupComponent, ColComponent, RowComponent } from '@coreui/angular';
import { Component, DestroyRef, ElementRef, inject, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { Chart, ChartConfiguration } from 'chart.js';

@Component({
  selector: 'dashboard-traffic-chart',
  standalone: true,
  templateUrl: './dashboard-traffic-chart.component.html',
  styleUrl: './dashboard-traffic-chart.component.scss',
  imports: [
    ReactiveFormsModule, ChartjsComponent, ButtonGroupComponent,
    RowComponent, ColComponent, ButtonDirective
  ]
})
export class DashboardTrafficChartComponent implements OnChanges {
  @Input() data: any;
  @Input() title!: string;
  @Input() summaryData: any;
  @Input() chartOptions: any;
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  chart!: Chart;
  viewMode: 'daily' | 'monthly' = 'monthly';
  chartInitialized = false;

  ngAfterViewInit(): void {
    this.buildChart();
    this.chartInitialized = true;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.chartInitialized) {
      this.updateChart();
    }
  }

  private updateChart(): void {
    const { labels, values } = this.extractChartData();

    const maxValue = Math.max(...values);

    this.chart.data.labels = labels;
    this.chart.data.datasets[0].data = values;

    if (this.chart.options?.scales?.['y']) {
      this.chart.options.scales['y'].max = Math.ceil(maxValue * 1.1); // <- force the max
      this.chart.options.scales['y'].ticks = {
        ...this.chart.options.scales['y'].ticks
      };
    }

    this.chart.update();
  }

  private extractChartData(): { labels: string[]; values: number[] } {
    let data =
      this.viewMode === 'monthly'
        ? this.data?.monthly
        : this.data?.daily;

    // Sort keys chronologically
    const sortedKeys = Object.keys(data || {}).sort();
    const labels = sortedKeys;
    const values = sortedKeys.map(key => Number(data[key]));

    return { labels, values };
  }

  private buildChart(): void {
    const { labels, values } = this.extractChartData();

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: this.title || 'Data',
          data: values,
          borderColor: 'rgba(54, 162, 235, 1)',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          tension: 0.3,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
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
      }
    };

    this.chart = new Chart(this.chartCanvas.nativeElement, config);
  }

  switchView(mode: 'daily' | 'monthly') {
    if (this.viewMode !== mode) {
      this.viewMode = mode;
      this.updateChart();
    }
  }
}
