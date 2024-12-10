import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { HttpClientModule } from "@angular/common/http";
import { HostserverMainComponent } from "./component/hostserver-main.component";
import { HostserverMainRoutingModule } from "./hostserver-routing.module";
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgZorroAntdModule } from "ng-zorro-antd";
import { SelTableModule } from "../../../core/selTable/sel-table.module";
import { CmdbDropDownModule } from "../../../core/dropdown/dropdown.module";
import { HostListModule } from "./host-list.module";
import { NodeDetailModule } from "./node-detail.module";
import { ComponentInstanceModule } from "./component-instance.module";
import { AutoFindRuleModule } from "./autofind-rule.module";
import { SyncTopoModule } from "./sync-topo.module";
import { PageMainModule } from "../page-main.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpModule,
    HostserverMainRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    HttpClientModule,
    SelTableModule,
    CmdbDropDownModule,
    HostListModule,
    NodeDetailModule,
    ComponentInstanceModule,
    AutoFindRuleModule,
    SyncTopoModule,
    PageMainModule,
  ],
  declarations: [HostserverMainComponent],
})
export class HostserverMainModule {}
