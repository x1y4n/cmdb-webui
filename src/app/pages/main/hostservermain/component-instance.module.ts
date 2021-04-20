import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ComponentInstanceComponent } from "./component/component-instance.component";
import { NgZorroAntdModule } from "ng-zorro-antd";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule],
  exports: [ComponentInstanceComponent],
  declarations: [ComponentInstanceComponent],
  providers: [],
})

export class ComponentInstanceModule {}
