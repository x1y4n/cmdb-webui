import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageMainComponent } from './component/page-main.component';
import { ModuleMainComponent } from './component/module-main.component';
import { PageMainRoutingModule } from './page-main.routing.module';
import { ZorkElementsModule } from '../../core/elements/zork-elements.module';
import { CmdbModuleModule } from '../business/cmdb-module.module';


@NgModule({
    imports: [PageMainRoutingModule, ZorkElementsModule, CommonModule, CmdbModuleModule],
    exports: [PageMainComponent, ModuleMainComponent],
    declarations: [PageMainComponent, ModuleMainComponent],
    providers: []
})
export class PageMainModule { }
