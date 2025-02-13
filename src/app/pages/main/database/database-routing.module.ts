import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { DatabaseComponent } from "./component/database.component";
const DatabaseRoutes: Routes = [{ path: "", component: DatabaseComponent }];

@NgModule({
  imports: [RouterModule.forChild(DatabaseRoutes), NgZorroAntdModule],
  exports: [RouterModule],
  declarations: [],
})
export class DatabaseRoutingModule {}
