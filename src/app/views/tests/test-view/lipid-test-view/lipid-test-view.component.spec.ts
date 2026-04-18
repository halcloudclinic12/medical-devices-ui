import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LipidTestViewComponent } from './lipid-test-view.component';

describe('LipidTestViewComponent', () => {
  let component: LipidTestViewComponent;
  let fixture: ComponentFixture<LipidTestViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LipidTestViewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LipidTestViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
