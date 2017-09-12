import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageMainComponent } from './component/page-main.component';
import { PageMainRoutingModule } from './page-main.routing.module';
import { ZorkElementsModule } from '../../core/elements/zork-elements.module';
import { CmdbModuleModule } from '../business/cmdb-module.module';
import { ModuleMainComponent } from './component/module-main.component';
import { RelaMainComponent } from './component/rela-main.component';
import { IconMainComponent } from './component/icon-main.component';

@NgModule({
    imports: [PageMainRoutingModule, ZorkElementsModule, CommonModule, CmdbModuleModule],
    exports: [PageMainComponent, ModuleMainComponent, RelaMainComponent, IconMainComponent],
    declarations: [PageMainComponent, ModuleMainComponent, RelaMainComponent, IconMainComponent],
    providers: []
})
export class PageMainModule { }
