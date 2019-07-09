import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { ConsumeMainComponent } from './component/consume-main.component'
import {ConsumeMainRoutingModule} from './consume-main-routing.module'
import { CmdbConsumeModule } from '../../consume/topo-main.module'



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        ConsumeMainRoutingModule,
        CmdbConsumeModule
    ],
    declarations: [ConsumeMainComponent],
})
export class ConsumeMainModule { }