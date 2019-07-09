import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RelaMainComponent } from './component/rela-main.component'


const relamainRoutes: Routes = [
    { path: '', component: RelaMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(relamainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class RelaMainRoutingModule { }