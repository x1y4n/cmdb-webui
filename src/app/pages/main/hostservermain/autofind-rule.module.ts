import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AutoFindRuleComponent } from "./component/autofind-rule.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { FormsModule ,ReactiveFormsModule} from '@angular/forms';
import {HostService} from './host-service'


@NgModule({
  imports: [CommonModule, NgZorroAntdModule,FormsModule,ReactiveFormsModule],
  exports: [AutoFindRuleComponent],
  declarations: [AutoFindRuleComponent],
  providers: [HostService],
})

export class AutoFindRuleModule {}
