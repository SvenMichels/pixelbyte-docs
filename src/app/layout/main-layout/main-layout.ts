import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

interface NavItem {
    label: string;
    path: string;
}

@Component({
    selector: 'app-main-layout',
    imports: [ RouterModule ],
    templateUrl: './main-layout.html',
    styleUrls: [ './main-layout.scss' ],
})
export class MainLayoutComponent {
    navItems: NavItem[] = [
        { label: 'Introduction', path: '/intro' },
        { label: 'Security Fundamentals', path: '/security' },
        { label: 'Practices & Standards', path: '/standards' },
        { label: 'Architecture & Design', path: '/architecture' },
        { label: 'Research Lab', path: '/research' },
        { label: 'API Reference', path: '/api' },
        { label: 'Changelog', path: '/changelog' },
    ];

    // expose a title signal used by the template
    readonly appTitle = signal('PixelByte Docs');
}
