import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicTestViewComponent } from './basic-test-view.component';

describe('BasicTestViewComponent', () => {
  let component: BasicTestViewComponent;
  let fixture: ComponentFixture<BasicTestViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicTestViewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BasicTestViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
