import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PageMainComponent } from './component/page-main.component';
import { PageMainRoutingModule } from './page-main.routing.module';
import { CmdbElementsModule } from '../../core/elements/cmdb-elements.module';
// import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
// import { ZorkTopoModule } from '../../core/topology/zork-topo.module';



@NgModule({
    imports: [PageMainRoutingModule, CommonModule, FormsModule, CmdbElementsModule],
    exports: [PageMainComponent],
    declarations: [PageMainComponent],
    providers: []
})
export class PageMainModule { }
