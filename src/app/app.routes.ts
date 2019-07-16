import { Route } from '@angular/router';
export const routes: Route[] = [
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadChildren: './core/login/cmdb-login.module#CmdbLoginModule'
    },
    {
        path: 'main',
        loadChildren: './pages/main/page-main.module#PageMainModule'
    },
]
