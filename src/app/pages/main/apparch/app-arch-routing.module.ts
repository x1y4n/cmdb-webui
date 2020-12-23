import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AppArchComponent } from "./component/app-arch.component";

const apparchRoutes: Routes = [{ path: "", component: AppArchComponent }];

@NgModule({
  imports: [RouterModule.forChild(apparchRoutes)],
  exports: [RouterModule],
  declarations: [],
})
export class AppArchRoutingModule {}
