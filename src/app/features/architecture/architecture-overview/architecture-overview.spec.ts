import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArchitectureOverviewComponent } from './architecture-overview';

describe('ArchitectureOverview', () => {
    let component: ArchitectureOverviewComponent;
    let fixture: ComponentFixture<ArchitectureOverviewComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ ArchitectureOverviewComponent ],
        })
          .compileComponents();

        fixture = TestBed.createComponent(ArchitectureOverviewComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
