import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ConfigmodifyReportComponent } from "./component/configmodify-report.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule,FormsModule, ReactiveFormsModule],
  exports: [ConfigmodifyReportComponent],
  declarations: [ConfigmodifyReportComponent],
})
export class ConfigmodifyReportModule {}
