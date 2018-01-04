import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { FileUploadModule } from "ng2-file-upload";
import { CmdbAuthorityComponent } from './component/cmdb-authority.component';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module'
import { CmdbTabselectorModule } from '../../core/tabselector/cmdb-tabselector.module'
import { CmdbAuthoritySysComponent } from '../authority/component/cmdb-authority-sys.component'
import { CmdbAuthorityRoleComponent } from '../authority/component/cmdb-authority-role.component'
import { CmdbAuthorityTabComponent } from '../authority/component/cmdb-authority-tab.component'
import { CmdbAuthorityTabstoryComponent } from '../authority/component/cmdb-authority-tabstory.component'
import { CmdbTreeModule } from '../../core/tree/cmdb-tree.module'
import { CmdbTableModule } from '../../core/table/cmdb-table.module'
import { CmdbAuthorityTableComponent } from '../../core/table/component/cmdb-authority-table.component'
import { SimpleNavtModule } from '../../core/simpNav/simple-nav.module'
import { SearchPipeModule } from '../../core/pipe/cmdb-filter.module'
// import { SearchPipe } from '../../core/pipe/search-filter.pipe'
import { NavSearchPipe } from '../../core/pipe/nav-search-filter.pipe'




@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, FileUploadModule, ZorkTopoModule, CmdbTabselectorModule, SimpleNavtModule, CmdbTreeModule, CmdbTableModule, SearchPipeModule],
    exports: [CmdbAuthorityComponent, CmdbAuthoritySysComponent, CmdbAuthorityRoleComponent, CmdbAuthorityTabstoryComponent, CmdbAuthorityTabComponent],
    declarations: [CmdbAuthorityComponent, CmdbAuthoritySysComponent, CmdbAuthorityRoleComponent, CmdbAuthorityTabstoryComponent, CmdbAuthorityTabComponent],
    providers: [CmdbService],
})
export class CmdbAuthoritytModule { }