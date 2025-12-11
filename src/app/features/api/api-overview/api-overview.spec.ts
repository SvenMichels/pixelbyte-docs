import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiOverviewComponent } from './api-overview';

describe('ApiOverview', () => {
    let component: ApiOverviewComponent;
    let fixture: ComponentFixture<ApiOverviewComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ ApiOverviewComponent ],
        })
          .compileComponents();

        fixture = TestBed.createComponent(ApiOverviewComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
