import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { NoagentMainComponent } from "./component/noagent-main.component";

const noagentmainRoutes: Routes = [
  { path: "", component: NoagentMainComponent },
];

@NgModule({
  imports: [RouterModule.forChild(noagentmainRoutes)],
  exports: [RouterModule],
  declarations: [],
})
export class ConfigModifyMainRoutingModule {}
