import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportMainUserComponent } from "./component/report-main-user.component";
import { ReportEchartsModule } from "./report-echarts-module";
import { NgZorroAntdModule } from "ng-zorro-antd";

@NgModule({
  imports: [CommonModule, ReportEchartsModule, NgZorroAntdModule],
  exports: [ReportMainUserComponent],
  declarations: [ReportMainUserComponent],
})

export class ReportMainUserModule {}
