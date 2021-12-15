import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NoagentMultipleAddComponent } from "./component/noagent-multiple-add.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule, FormsModule, ReactiveFormsModule],
  exports: [NoagentMultipleAddComponent],
  declarations: [NoagentMultipleAddComponent],
})
export class NoagentMultipleAddModule {}
