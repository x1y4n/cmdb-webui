import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportCenterComponent } from "./component/report-center.component";
import { ReportCenterRoutingModule } from "./report-center-routing.module";
import { ReportMainModule } from "./report-main.module";
import {ReportMainUserModule} from './report-main-user.module'
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgZorroAntdModule } from "ng-zorro-antd"
import { CmdbConsumeModule} from '../../consume/topo-main.module';
import {ReportService} from './report-service'
// import { reportTableView} from '../../consume/component/reportTableView.component';
// import { CmdbWaterMarkComponent } from '../../../../app/core/chart/cmdb-chart.module'

@NgModule({
  imports: [
    CommonModule,
    ReportCenterRoutingModule,
    ReportMainModule,
    FormsModule,
    ReactiveFormsModule,
    NgZorroAntdModule,
    ReportMainUserModule,
    CmdbConsumeModule,
  ],
  declarations: [ReportCenterComponent],
  providers: [ReportService],
})
export class ReportCenterModule {}
