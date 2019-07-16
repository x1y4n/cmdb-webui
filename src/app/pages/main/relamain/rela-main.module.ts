import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RelaMainComponent } from './component/rela-main.component'
import {RelaMainRoutingModule} from './rela-main-routing.module'
import { CmdbRelaModule } from '../../relation/cmdb-rela.module';



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        RelaMainRoutingModule,
        CmdbRelaModule
    ],
    declarations: [RelaMainComponent],
})
export class RelaMainModule { }