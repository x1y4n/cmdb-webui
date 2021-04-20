import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NodeDetailComponent } from "./component/node-detail.component";
import { NgZorroAntdModule } from "ng-zorro-antd";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule],
  exports: [NodeDetailComponent],
  declarations: [NodeDetailComponent],
  providers: [],
})

export class NodeDetailModule {}
