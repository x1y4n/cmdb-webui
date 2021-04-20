import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HostListComponent } from "./component/host-list.component";
import { NgZorroAntdModule } from "ng-zorro-antd";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule],
  exports: [HostListComponent],
  declarations: [HostListComponent],
  providers: [],
})

export class HostListModule {}
