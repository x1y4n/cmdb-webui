import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { ModuleMainComponent } from './component/module-main.component'
import {ModuleMainRoutingModule} from './module-main-routing.module'
import { CmdbModuleModule } from '../../business/cmdb-module.module';



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        ModuleMainRoutingModule,
        CmdbModuleModule
    ],
    declarations: [ModuleMainComponent],
})
export class ModuleMainModule { }