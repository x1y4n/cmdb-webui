import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CmdbLoginComponent }   from './component/cmdb-login.component';

const loginRoutes: Routes = [
    { path: '', component: CmdbLoginComponent }
];

@NgModule({
    imports: [ RouterModule.forChild(loginRoutes) ],
    exports: [ RouterModule ],
    declarations: [],
})
export class CmdbLoginRoutingModule { }
