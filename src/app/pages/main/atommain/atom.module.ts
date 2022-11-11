import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { HttpClientModule } from "@angular/common/http";
import { AtomComponent } from "./component/atom.component";
import { TestRoutingModule } from "./atom-routing.module";
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgZorroAntdModule } from "ng-zorro-antd";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpModule,
    TestRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  declarations: [AtomComponent],
})
export class AtomModule {}
