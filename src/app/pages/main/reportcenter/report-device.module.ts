import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportDeviceComponent } from "./component/report-device.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { ReportService } from "./report-service";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule, FormsModule, ReactiveFormsModule],
  exports: [ReportDeviceComponent],
  declarations: [ReportDeviceComponent],
  providers: [ReportService],
})
export class ReportDeviceModule {}
