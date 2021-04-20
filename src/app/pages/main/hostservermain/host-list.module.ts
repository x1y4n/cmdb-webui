import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HostListComponent } from "./component/host-list.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { HttpClientModule } from "@angular/common/http";
import { SelTableModule } from "../../../core/selTable/sel-table.module";
import { CmdbDropDownModule } from "../../../core/dropdown/dropdown.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    HttpClientModule,
    SelTableModule,
    CmdbDropDownModule,
  ],
  exports: [HostListComponent],
  declarations: [HostListComponent],
  providers: [],
})
export class HostListModule {}
