import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { RouterModule } from "@angular/router";
import { CmdbService } from "../../../core/service/cmdb-service.service";
import { ZorkPagingModule } from "../../../core/paging/zork-paging.module";
import { CmdbTableModule } from "../../../core/table/cmdb-table.module";
import { CmdbChartModule } from "../../../core/chart/cmdb-chart.module";
import { MultiselectModule } from "../../../core/multiselect/multiselect.module";
import { TimelineModule } from "../../../core/timeline/timeline.module";
import { CmdbModuleModule } from "../../../pages/business/cmdb-module.module";
import { NgZorroAntdModule } from "ng-zorro-antd";

import { CabinetManageComponent } from "./component/cabinet-manage.component";
import { CabinetManageRoutingModule } from "./cabinet-manage-routing.module";

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    HttpModule,
    ZorkPagingModule,
    CmdbTableModule,
    CmdbChartModule,
    MultiselectModule,
    TimelineModule,
    CmdbModuleModule,
    NgZorroAntdModule,
    CabinetManageRoutingModule
  ],
  exports: [CabinetManageComponent],
  declarations: [CabinetManageComponent],
  providers: [CmdbService],
})

export class CabinetManageModule {}
