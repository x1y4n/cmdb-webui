import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { FileUploadModule } from "ng2-file-upload";
import { CmdbModuleComponent } from './component/cmdb-module.component';
import { CmdbModuleNavComponent } from './component/cmdb-module-nav.component';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module'
import { CmdbTabselectorModule } from '../../core/tabselector/cmdb-tabselector.module'
import { SelectInputModule } from '../../core/selectInput/select-input.module'
import { SelTableModule } from '../../core/selTable/sel-table.module'
import { TimelineModule } from '../../core/timeline/timeline.module'
// import { cmdbDynSelComponent } from './component/cmdb-dyn-sel.component'
// import { DynamicModule } from '../../core/dynamic/dynamic.module'

@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, TimelineModule, HttpModule, ZorkPagingModule, FileUploadModule, ZorkTopoModule, CmdbTabselectorModule, SelectInputModule, SelTableModule],
    exports: [CmdbModuleNavComponent, CmdbModuleComponent],
    declarations: [CmdbModuleNavComponent, CmdbModuleComponent],
    providers: [CmdbService],
})
export class CmdbModuleModule { }
