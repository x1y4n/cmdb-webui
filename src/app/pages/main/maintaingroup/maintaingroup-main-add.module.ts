import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MaintaingroupMainAddComponent } from "./component/maintaingroup-main-add.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ResourceMainAddRoutingModule } from "./maintaingroupadd-routing.module";

@NgModule({
  imports: [
    CommonModule,
    NgZorroAntdModule,
    FormsModule,
    ReactiveFormsModule,
    ResourceMainAddRoutingModule,
  ],
  declarations: [MaintaingroupMainAddComponent],
})
export class MaintaingroupMainAddModule {}
