import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConfigmodifyMainComponent } from './component/configmodify-main.component'


const configmodifymainRoutes: Routes = [
    { path: '', component: ConfigmodifyMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(configmodifymainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class ConfigModifyMainRoutingModule { }