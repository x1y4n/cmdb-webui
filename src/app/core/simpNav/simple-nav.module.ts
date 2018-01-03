import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { FileUploadModule } from "ng2-file-upload";
import { SimpleNavComponent } from './component/simple-nav.component';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module'
import { CmdbTabselectorModule } from '../../core/tabselector/cmdb-tabselector.module'
import { CmdbTreeModule } from '../../core/tree/cmdb-tree.module'
import { CmdbTableModule } from '../../core/table/cmdb-table.module'
import { CmdbAuthorityTableComponent } from '../../core/table/component/cmdb-authority-table.component'
import { SearchPipeModule } from '../../core/pipe/cmdb-filter.module'
import { NavSearchPipe } from '../../core/pipe/nav-search-filter.pipe'





@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, FileUploadModule, ZorkTopoModule, CmdbTabselectorModule, CmdbTreeModule, CmdbTableModule, SearchPipeModule],
    exports: [SimpleNavComponent],
    declarations: [SimpleNavComponent],
    providers: [CmdbService],
})
export class SimpleNavtModule { }