import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportCenterComponent } from "./component/report-center.component";
import { ReportCenterRoutingModule } from "./report-center-routing.module";
import { ReportMainModule } from "./report-main.module";
import { ReportMainGroupModule } from "./report-main-group.module";
import { ReportMainUserModule } from "./report-main-user.module";
import { ReportCheckResultModule } from "./report-check-result.module";
import { ReportWarehouseModule } from "./report-warehouse.module";
import { ReportDeviceModule } from "./report-device.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { CmdbConsumeModule } from "../../consume/topo-main.module";
import { ReportService } from "./report-service";
// import { reportTableView} from '../../consume/component/reportTableView.component';
// import { CmdbWaterMarkComponent } from '../../../../app/core/chart/cmdb-chart.module'

@NgModule({
  imports: [
    CommonModule,
    ReportCenterRoutingModule,
    ReportMainModule,
    ReportMainGroupModule,
    FormsModule,
    ReactiveFormsModule,
    NgZorroAntdModule,
    ReportMainUserModule,
    CmdbConsumeModule,
    ReportCheckResultModule,
    ReportWarehouseModule,
    ReportDeviceModule,
  ],
  declarations: [ReportCenterComponent],
  providers: [ReportService],
})
export class ReportCenterModule {}
