import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { MaintainMainComponent } from './component/maintain-main.component'
import {MaintainMainRoutingModule} from './maintain-main-routing.module'
import { CmdbMaintainModule } from '../../maintain/cmdb-maintain.module'



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        MaintainMainRoutingModule,
        CmdbMaintainModule
    ],
    declarations: [MaintainMainComponent],
})
export class MaintainMainModule { }