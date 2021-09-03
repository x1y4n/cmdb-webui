import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportCheckResultComponent } from "./component/report-check-result.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { ReportService } from "./report-service";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule, FormsModule, ReactiveFormsModule],
  exports: [ReportCheckResultComponent],
  declarations: [ReportCheckResultComponent],
  providers: [ReportService],
})
export class ReportCheckResultModule {}
