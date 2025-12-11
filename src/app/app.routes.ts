import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            { path: '', redirectTo: 'intro', pathMatch: 'full' },

            {
                path: 'intro',
                loadComponent: () =>
                  import('./features/intro/intro-home/intro-home').then(m => m.IntroComponent),
            },
            {
                path: 'security',
                loadComponent: () =>
                  import('./features/security-overview/security-overview').then(m => m.SecurityOverviewComponent),
            },
            {
                path: 'standards',
                loadComponent: () =>
                  import('./features/standards/standards').then(m => m.StandardComponent),
            },
            {
                path: 'architecture',
                loadComponent: () =>
                  import('./features/architecture/architecture-overview/architecture-overview').then(m => m.ArchitectureOverviewComponent),
            },
            {
                path: 'research',
                loadComponent: () =>
                  import('./features/research-lab/research-lab').then(m => m.ResearchLabComponent),
            },
            {
                path: 'api',
                loadComponent: () =>
                  import('./features/api/api-overview/api-overview').then(m => m.ApiOverviewComponent),
            },
            {
                path: 'changelog',
                loadComponent: () =>
                  import('./features/changelog/changelog').then(m => m.ChangelogComponent),
            },
        ],
    },
    { path: '**', redirectTo: 'intro' },
];
