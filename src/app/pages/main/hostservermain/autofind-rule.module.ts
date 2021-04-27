import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AutoFindRuleComponent } from "./component/autofind-rule.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule } from '@angular/forms';
// import { NzDrawerModule } from 'ng-zorro-antd/drawer';

@NgModule({
  imports: [CommonModule, NgZorroAntdModule,FormsModule],
  exports: [AutoFindRuleComponent],
  declarations: [AutoFindRuleComponent],
  providers: [],
})

export class AutoFindRuleModule {}
