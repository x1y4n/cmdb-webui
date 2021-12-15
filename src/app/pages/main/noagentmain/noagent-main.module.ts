import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { HttpClientModule } from "@angular/common/http";
import { NoagentMainComponent } from "./component/noagent-main.component";
import { ConfigModifyMainRoutingModule } from "./noagent-routing.module";
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgZorroAntdModule } from "ng-zorro-antd";
import { NoagentReportModule } from "./noagent-report.module";
import { NoagentReportEditModule } from "./noagent-report-edit.module";
import { NoagentMultipleAddModule } from "./noagent-multiple-add.module";
import { ConfigService } from "./config.service";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpModule,
    ConfigModifyMainRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    HttpClientModule,
    NoagentReportModule,
    NoagentReportEditModule,
    NoagentMultipleAddModule,
  ],
  declarations: [NoagentMainComponent],
  providers: [ConfigService],
})
export class NoagentMainModule {}
