import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NoagentReportEditComponent } from "./component/noagent-report-edit.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule, FormsModule, ReactiveFormsModule],
  exports: [NoagentReportEditComponent],
  declarations: [NoagentReportEditComponent],
})
export class NoagentReportEditModule {}
