import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { IconMainComponent } from './component/icon-main.component'
import {IconMainRoutingModule} from './icon-main-routing.module'
import { CmdbIconModule } from '../../icon/cmdb-icon.module'



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        IconMainRoutingModule,
        CmdbIconModule
    ],
    declarations: [IconMainComponent],
})
export class IconMainModule { }