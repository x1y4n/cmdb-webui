import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { HttpClientModule } from "@angular/common/http";
import { DatabaseComponent } from "./component/database.component";
import { DatabaseRoutingModule } from "./database-routing.module";
import { NgZorroAntdModule } from "ng-zorro-antd";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpModule,
    DatabaseRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  exports: [DatabaseComponent],
  declarations: [DatabaseComponent],
})
export class DatabaseModule {}
