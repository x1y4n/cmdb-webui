import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PageMainComponent } from './component/page-main.component';
import { PageMainRoutingModule } from './page-main.routing.module';
import { CmdbElementsModule } from '../../core/elements/cmdb-elements.module';
import { CmdbModuleModule } from '../business/cmdb-module.module';
import { CmdbRelaModule } from '../relation/cmdb-rela.module';
import { CmdbIconModule } from '../icon/cmdb-icon.module'
import { ModuleMainComponent } from './component/module-main.component';
import { RelaMainComponent } from './component/rela-main.component';
import { IconMainComponent } from './component/icon-main.component';
import { TopoMainComponent } from './component/topo-main.component';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoComponent } from '../../core/topology/component/zork-topo.component';

@NgModule({
    imports: [PageMainRoutingModule, CmdbElementsModule, CommonModule, CmdbModuleModule, FormsModule, ZorkPagingModule, CmdbRelaModule, CmdbIconModule],
    exports: [PageMainComponent, ModuleMainComponent, RelaMainComponent, IconMainComponent, TopoMainComponent, ZorkTopoComponent],
    declarations: [PageMainComponent, ModuleMainComponent, RelaMainComponent, IconMainComponent, TopoMainComponent, ZorkTopoComponent],
    providers: []
})
export class PageMainModule { }
