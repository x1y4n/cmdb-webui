import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ComponentInstanceComponent } from "./component/component-instance.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [CommonModule, NgZorroAntdModule,FormsModule],
  exports: [ComponentInstanceComponent],
  declarations: [ComponentInstanceComponent],
  providers: [],
})

export class ComponentInstanceModule {}
