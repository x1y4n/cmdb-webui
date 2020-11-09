import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HostserverMainComponent } from './component/hostserver-main.component'


const hostservermain: Routes = [
    { path: '', component: HostserverMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(hostservermain)
    ],
    exports: [RouterModule],
    declarations: []
})
export class HostserverMainRoutingModule { }