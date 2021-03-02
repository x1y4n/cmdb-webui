import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ReportCenterComponent } from "./component/report-center.component";

const reportCenterRoutes: Routes = [{ path: "", component: ReportCenterComponent }];

@NgModule({
  imports: [RouterModule.forChild(reportCenterRoutes)],
  exports: [RouterModule, ],
  declarations: [],
})
export class ReportCenterRoutingModule {}
