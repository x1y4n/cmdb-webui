import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReportWarehouseComponent } from "./component/report-warehouse.component";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { ReportService } from "./report-service";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
  imports: [CommonModule, NgZorroAntdModule, FormsModule, ReactiveFormsModule],
  exports: [ReportWarehouseComponent],
  declarations: [ReportWarehouseComponent],
  providers: [ReportService],
})
export class ReportWarehouseModule {}
