import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportMainUserComponent } from "./component/report-main-user.component";
import { ReportEchartsModule } from "./report-echarts-module";
import { NgZorroAntdModule } from "ng-zorro-antd";
import {ReportService} from './report-service'

@NgModule({
  imports: [CommonModule, ReportEchartsModule, NgZorroAntdModule],
  exports: [ReportMainUserComponent],
  declarations: [ReportMainUserComponent],
  providers: [ReportService],
})

export class ReportMainUserModule {}
