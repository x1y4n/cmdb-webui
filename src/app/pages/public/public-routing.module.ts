import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PublicComponent } from './component/public.component'


const publicRoutes: Routes = [
    { path: '', component: PublicComponent },
];

@NgModule({
    imports: [
        RouterModule.forChild(publicRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class PublicRoutingModule { }