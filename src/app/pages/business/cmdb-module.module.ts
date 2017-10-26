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
import { dynSelComponent } from './component/dyn-sel.component'
import { CmdbTabselectorModule } from '../../core/tabselector/cmdb-tabselector.module'
// import { cmdbDynSelComponent } from './component/cmdb-dyn-sel.component'
// import { DynamicModule } from '../../core/dynamic/dynamic.module'

@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, FileUploadModule, ZorkTopoModule, CmdbTabselectorModule],
    exports: [CmdbModuleNavComponent, CmdbModuleComponent],
    entryComponents: [dynSelComponent],
    declarations: [CmdbModuleNavComponent, CmdbModuleComponent, dynSelComponent],
    providers: [CmdbService],
})
export class CmdbModuleModule { }
