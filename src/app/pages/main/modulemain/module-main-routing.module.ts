import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ModuleMainComponent } from './component/module-main.component'


const modulemainRoutes: Routes = [
    { path: '', component: ModuleMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(modulemainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class ModuleMainRoutingModule { }