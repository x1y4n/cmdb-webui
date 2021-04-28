import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportMainGroupComponent } from "./component/report-main-group.component";
import { ReportEchartsModule } from "./report-echarts-module";
import { NgZorroAntdModule } from "ng-zorro-antd";
import {ReportService} from './report-service'

@NgModule({
  imports: [CommonModule, ReportEchartsModule, NgZorroAntdModule],
  exports: [ReportMainGroupComponent],
  declarations: [ReportMainGroupComponent],
  providers: [ReportService],
})
export class ReportMainGroupModule {}
