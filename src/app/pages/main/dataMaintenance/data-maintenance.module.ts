import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { ModuleMainComponent } from "./component/data-maintenance.component";
import { ModuleMainRoutingModule } from "./data-maintenance-routing.module";
import { ZorkPagingModule } from "../../../core/paging/zork-paging.module";
import { CmdbDropDownModule } from "../../../core/dropdown/dropdown.module";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { SelTableModule } from "../../../core/selTable/sel-table.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpModule,
    ModuleMainRoutingModule,
    ZorkPagingModule,
    NgZorroAntdModule,
    CmdbDropDownModule,
    SelTableModule,
  ],
  declarations: [ModuleMainComponent],
})
export class DataMaintenanceModule {}
