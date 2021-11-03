import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NoagentReportComponent } from "./component/noagent-report.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule, FormsModule, ReactiveFormsModule],
  exports: [NoagentReportComponent],
  declarations: [NoagentReportComponent],
})
export class NoagentReportModule {}
