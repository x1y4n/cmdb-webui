import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ConfigmodifyReportEditComponent } from "./component/configmodify-report-edit.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule,FormsModule, ReactiveFormsModule],
  exports: [ConfigmodifyReportEditComponent],
  declarations: [ConfigmodifyReportEditComponent],
})
export class ConfigmodifyReportEditModule {}
