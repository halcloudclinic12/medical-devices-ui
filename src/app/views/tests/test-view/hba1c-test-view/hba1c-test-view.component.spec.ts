import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hba1cTestViewComponent } from './hba1c-test-view.component';

describe('Hba1cTestViewComponent', () => {
  let component: Hba1cTestViewComponent;
  let fixture: ComponentFixture<Hba1cTestViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hba1cTestViewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Hba1cTestViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
