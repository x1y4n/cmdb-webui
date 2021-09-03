import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { RouterModule } from "@angular/router";
import { FileUploadModule } from "ng2-file-upload";
import { CmdbTableComponent } from "./component/cmdb-table.component";
import { CmdbMaintainTableComponent } from "./component/cmdb-maintain-table.component";
import { CmdbService } from "../../core/service/cmdb-service.service";
import { ZorkPagingModule } from "../../core/paging/zork-paging.module";
import { ZorkTopoModule } from "../../core/topology/zork-topo.module";
import { MultiselectModule } from "../../core/multiselect/multiselect.module";
import { CmdbAuthorityTableComponent } from "./component/cmdb-authority-table.component";
import { CmdbInstanceModifyModule } from "../../pages/modifyinstance/cmdb-instance-modify.module";
import { AutoSelectTableComponent } from "./component/auto-select-table.component";
import { AutoDetailTableComponent } from "./component/auto-detail-table.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { EssenceNg2PrintModule } from "essence-ng2-print";

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    HttpModule,
    ZorkPagingModule,
    FileUploadModule,
    ZorkTopoModule,
    MultiselectModule,
    NgZorroAntdModule,
    CmdbInstanceModifyModule,
    EssenceNg2PrintModule
  ],
  exports: [
    CmdbTableComponent,
    CmdbAuthorityTableComponent,
    CmdbMaintainTableComponent,
    AutoSelectTableComponent,
    AutoDetailTableComponent,
  ],
  declarations: [
    CmdbTableComponent,
    CmdbAuthorityTableComponent,
    CmdbMaintainTableComponent,
    AutoSelectTableComponent,
    AutoDetailTableComponent,
  ],
  providers: [CmdbService],
})
export class CmdbTableModule {}
