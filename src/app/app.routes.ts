import { Route } from '@angular/router';
import { AppComponent } from './app.component';
import { CmdbLoginComponent } from './core/login/component/cmdb-login.component';
export const routes: Route[] = [
    {
    path: 'login',
    component: CmdbLoginComponent
}
]
