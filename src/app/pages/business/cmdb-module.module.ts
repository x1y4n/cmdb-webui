import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule, Routes } from '@angular/router';
import { FileUploadModule } from "ng2-file-upload";
import { CmdbModuleComponent } from './component/cmdb-module.component';
import { CmdbModuleNavComponent } from './component/cmdb-module-nav.component';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module'
import { SelTableModule } from '../../core/selTable/sel-table.module'
import { TimelineModule } from '../../core/timeline/timeline.module'
import { CmdbDropDownModule } from '../../core/dropdown/dropdown.module';
import { CmdbMultiSelectModule } from '../../core/cmdbmultiselect/cmdb-multiselect.module';
import { Route, ActivatedRoute } from '@angular/router';
// import { CmdbModuleInsComponent } from './component/cmdb-module-ins.component'
import { NgZorroAntdModule } from 'ng-zorro-antd';


@NgModule({
    imports: [CommonModule,
        RouterModule,
        FormsModule,
        TimelineModule,
        CmdbDropDownModule,
        HttpModule,
        ZorkPagingModule,
        FileUploadModule,
        ZorkTopoModule,
        SelTableModule,
        NgZorroAntdModule,
        CmdbMultiSelectModule
    ],
    exports: [CmdbModuleNavComponent, CmdbModuleComponent],
    declarations: [CmdbModuleNavComponent, CmdbModuleComponent],
    providers: [CmdbService],
})
export class CmdbModuleModule { }
