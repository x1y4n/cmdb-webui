import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { HttpClientModule } from "@angular/common/http";
import { MaintaingroupMainComponent } from "./component/maintaingroup-main.component";
import { ResourceMainRoutingModule } from "./maintaingroup-routing.module";
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgZorroAntdModule } from "ng-zorro-antd";
import { PageMainModule } from "../page-main.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpModule,
    ResourceMainRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    HttpClientModule,
    PageMainModule,
  ],
  declarations: [MaintaingroupMainComponent],
})
export class MaintaingroupMainModule {}
