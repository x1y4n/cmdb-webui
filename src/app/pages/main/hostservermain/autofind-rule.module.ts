import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AutoFindRuleComponent } from "./component/autofind-rule.component";
import { NgZorroAntdModule } from "ng-zorro-antd";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule],
  exports: [AutoFindRuleComponent],
  declarations: [AutoFindRuleComponent],
  providers: [],
})

export class AutoFindRuleModule {}
