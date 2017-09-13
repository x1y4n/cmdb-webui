import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PageMainComponent } from './component/page-main.component';
import { PageMainRoutingModule } from './page-main.routing.module';
import { ZorkElementsModule } from '../../core/elements/zork-elements.module';
import { CmdbModuleModule } from '../business/cmdb-module.module';
import { ModuleMainComponent } from './component/module-main.component';
import { RelaMainComponent } from './component/rela-main.component';
import { IconMainComponent } from './component/icon-main.component';
import { TopoMainComponent } from './component/topo-main.component';
import { ZorkPagingComponent } from '../../core/paging/component/zork-paging.component';
import { ZorkTopoComponent } from '../../core/topology/component/zork-topo.component';

@NgModule({
    imports: [PageMainRoutingModule, ZorkElementsModule, CommonModule, CmdbModuleModule,FormsModule ],
    exports: [PageMainComponent, ModuleMainComponent, RelaMainComponent, IconMainComponent,TopoMainComponent,ZorkPagingComponent,ZorkTopoComponent],
    declarations: [PageMainComponent, ModuleMainComponent, RelaMainComponent, IconMainComponent,TopoMainComponent,ZorkPagingComponent,ZorkTopoComponent],
    providers: []
})
export class PageMainModule { }
