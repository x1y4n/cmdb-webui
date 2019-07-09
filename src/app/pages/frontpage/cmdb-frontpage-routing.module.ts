import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CmdbFrontPageComponent } from './component/cmdb-frontpage.component'


const frontPageRoutes: Routes = [
    { path: '', component: CmdbFrontPageComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(frontPageRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class CmdbFrontPageRoutingModule { }