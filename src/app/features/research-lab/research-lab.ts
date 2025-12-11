import { Component, signal } from '@angular/core';
import { RESEARCH_CARDS } from '../../data/data';
import { PbCardComponent } from '../../shared/pb-card/pb-card';

@Component({
    selector: 'app-research-lab',
    imports: [ PbCardComponent ],
    templateUrl: './research-lab.html',
    styleUrls: [ './research-lab.scss' ],
})
export class ResearchLabComponent {
    readonly cards = signal(RESEARCH_CARDS);
    readonly cardsList = RESEARCH_CARDS;
}
