import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UseValueComponent } from './use-value-component';

describe('Home', () => {
  let component: UseValueComponent;
  let fixture: ComponentFixture<UseValueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UseValueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UseValueComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
