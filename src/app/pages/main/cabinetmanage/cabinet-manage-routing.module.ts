import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CabinetManageComponent } from './component/cabinet-manage.component'


const cabinetmanageRoutes: Routes = [
    { path: '', component: CabinetManageComponent }
];

@NgModule({
    imports: [
        RouterModule.forChild(cabinetmanageRoutes)
    ],
    exports: [RouterModule],
    declarations: []
})
export class CabinetManageRoutingModule { }