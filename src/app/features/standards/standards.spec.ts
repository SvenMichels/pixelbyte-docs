import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StandardComponent } from './standards';

describe('StandardComponent', () => {
  let component: StandardComponent;
  let fixture: ComponentFixture<StandardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StandardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StandardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
