import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NodeDetailComponent } from "./component/node-detail.component";
import { NgZorroAntdModule } from "ng-zorro-antd";

import { FormsModule, ReactiveFormsModule } from "@angular/forms";
@NgModule({
  imports: [CommonModule, NgZorroAntdModule, FormsModule, ReactiveFormsModule],
  exports: [NodeDetailComponent],
  declarations: [NodeDetailComponent],
  providers: [],
})
export class NodeDetailModule {}
