import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardTrafficChartComponent } from './dashboard-traffic-chart.component';

describe('DashboardTrafficChartComponent', () => {
  let component: DashboardTrafficChartComponent;
  let fixture: ComponentFixture<DashboardTrafficChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardTrafficChartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DashboardTrafficChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
