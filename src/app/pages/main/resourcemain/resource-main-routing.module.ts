import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResourceMainComponent } from './component/resource-main.component'


const resourcemainRoutes: Routes = [
    { path: '', component: ResourceMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(resourcemainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class ResourceMainRoutingModule { }