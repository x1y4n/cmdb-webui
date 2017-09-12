import { Route } from '@angular/router';
import { AppComponent } from './app.component';
import { ZorkLoginComponent } from './core/login/component/zork-login.component';
export const routes: Route[] = [
    {
    path: 'login',
    component: ZorkLoginComponent
}
]
