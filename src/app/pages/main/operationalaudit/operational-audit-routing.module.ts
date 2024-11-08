import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { OperationalAuditComponent } from "./component/operational-audit.component";
const operationalAuditRoutes: Routes = [
  { path: "", component: OperationalAuditComponent },
];

@NgModule({
  imports: [RouterModule.forChild(operationalAuditRoutes), NgZorroAntdModule],
  exports: [RouterModule],
  declarations: [],
})
export class OperationalAuditRoutingModule {}
