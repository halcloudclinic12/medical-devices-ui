import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestPatientTimelineComponent } from './test-patient-timeline.component';

describe('TestPatientTimelineComponent', () => {
  let component: TestPatientTimelineComponent;
  let fixture: ComponentFixture<TestPatientTimelineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestPatientTimelineComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TestPatientTimelineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
