import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResearchLabComponent } from './research-lab';

describe('ResearchLabComponent', () => {
  let component: ResearchLabComponent;
  let fixture: ComponentFixture<ResearchLabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResearchLabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResearchLabComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
