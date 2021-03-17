import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportMainComponent } from "./component/report-main.component";
import { ReportEchartsModule } from "./report-echarts-module";
import { NgZorroAntdModule } from "ng-zorro-antd";
import {ReportService} from './report-service'

@NgModule({
  imports: [CommonModule, ReportEchartsModule, NgZorroAntdModule],
  exports: [ReportMainComponent],
  declarations: [ReportMainComponent],
  providers: [ReportService],
})
export class ReportMainModule {}
