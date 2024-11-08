import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { HttpClientModule } from "@angular/common/http";
import { OperationalAuditComponent } from "./component/operational-audit.component";
import { OperationalAuditRoutingModule } from "./operational-audit-routing.module";
import { NgZorroAntdModule } from "ng-zorro-antd";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpModule,
    OperationalAuditRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  exports: [OperationalAuditComponent],
  declarations: [OperationalAuditComponent],
})
export class OperationalAuditModule {}
