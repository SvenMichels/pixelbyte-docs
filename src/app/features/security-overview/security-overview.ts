import { Component, signal } from '@angular/core';
import { SECURITY_CARDS } from '../../data/data';
import { PageHeaderComponent } from '../../shared/page-header/page-header';
import { PbCardComponent } from '../../shared/pb-card/pb-card';

@Component({
    selector: 'app-security-overview',
    imports: [
        PageHeaderComponent,
        PbCardComponent,
    ],
    templateUrl: './security-overview.html',
    styleUrls: [ './security-overview.scss' ],
})
export class SecurityOverviewComponent {
    readonly cards = signal(SECURITY_CARDS);
    readonly cardsList = SECURITY_CARDS;
}
