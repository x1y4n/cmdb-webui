import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MaintaingroupMainComponent } from './component/maintaingroup-main.component'


const maintaingroupRoutes: Routes = [
    { path: '', component: MaintaingroupMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(maintaingroupRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class ResourceMainRoutingModule { }