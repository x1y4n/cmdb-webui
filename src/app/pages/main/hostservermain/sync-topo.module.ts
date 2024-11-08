import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SyncTopoComponent } from "./component/sync-topo.component";
import { NgZorroAntdModule } from "ng-zorro-antd";

import { FormsModule, ReactiveFormsModule } from "@angular/forms";
@NgModule({
  imports: [CommonModule, NgZorroAntdModule, FormsModule, ReactiveFormsModule],
  exports: [SyncTopoComponent],
  declarations: [SyncTopoComponent],
  providers: [],
})
export class SyncTopoModule {}
