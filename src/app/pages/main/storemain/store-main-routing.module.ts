import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StoreMainComponent } from './component/store-main.component'


const storemainRoutes: Routes = [
    { path: '', component: StoreMainComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(storemainRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class StoreMainRoutingModule { }