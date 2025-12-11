import { Component, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/page-header/page-header';
import { PbCardComponent } from '../../../shared/pb-card/pb-card';
import { INTRO_CARDS } from '../../../data/data';

@Component({
    selector: 'app-intro-home',
    imports: [ PageHeaderComponent, PbCardComponent ],
    templateUrl: './intro-home.html',
    styleUrls: [ './intro-home.scss' ],
})
export class IntroComponent {

    readonly cards = signal(INTRO_CARDS);
    readonly cardsList = INTRO_CARDS;

}
