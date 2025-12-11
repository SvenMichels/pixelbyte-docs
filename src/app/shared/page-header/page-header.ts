import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
     selector: 'app-page-header',
     templateUrl: './page-header.html',
     styleUrls: [ './page-header.scss' ],
     changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeaderComponent {
    // inputs as functions per repo coding instructions
    title = input<string>('');
    subtitle = input<string>('');
    kicker = input<string>(''); // kleine Zeile oben drüber (z. B. "Overview" / "Security")
}
