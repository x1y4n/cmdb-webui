import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConsumeMainComponent } from './component/consume-main.component'


const consumemainRoutes: Routes = [
    { path: '', component: ConsumeMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(consumemainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class ConsumeMainRoutingModule { }