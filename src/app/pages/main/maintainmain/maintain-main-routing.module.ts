import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MaintainMainComponent } from './component/maintain-main.component'


const maintainmainRoutes: Routes = [
    { path: '', component: MaintainMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(maintainmainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class MaintainMainRoutingModule { }