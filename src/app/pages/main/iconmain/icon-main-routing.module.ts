import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IconMainComponent } from './component/icon-main.component'


const iconmainRoutes: Routes = [
    { path: '', component: IconMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(iconmainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class IconMainRoutingModule { }