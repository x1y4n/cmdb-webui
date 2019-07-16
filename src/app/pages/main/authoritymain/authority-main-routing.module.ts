import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthorityMainComponent } from './component/authority-main.component'


const authoritymainRoutes: Routes = [
    { path: '', component: AuthorityMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(authoritymainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class AuthorityMainRoutingModule { }