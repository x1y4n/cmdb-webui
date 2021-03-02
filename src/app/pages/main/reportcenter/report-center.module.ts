import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportCenterComponent } from "./component/report-center.component";
import { ReportCenterRoutingModule } from "./report-center-routing.module";
import { ReportMainModule } from "./report-main.module";
import {ReportMainUserModule} from './report-main-user.module'
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgZorroAntdModule } from "ng-zorro-antd"

@NgModule({
  imports: [
    CommonModule,
    ReportCenterRoutingModule,
    ReportMainModule,
    FormsModule,
    ReactiveFormsModule,
    NgZorroAntdModule,
    ReportMainUserModule,
  ],
  declarations: [ReportCenterComponent],
})
export class ReportCenterModule {}
