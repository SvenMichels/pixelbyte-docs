import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PbCardComponent } from './pb-card';

describe('PbCard', () => {
  let component: PbCardComponent;
  let fixture: ComponentFixture<PbCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PbCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PbCardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
