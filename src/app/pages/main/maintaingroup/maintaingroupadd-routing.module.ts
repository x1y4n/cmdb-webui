import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MaintaingroupMainAddComponent } from "./component/maintaingroup-main-add.component";

const maintaingroupRoutes: Routes = [
  { path: "", component: MaintaingroupMainAddComponent },
];

@NgModule({
  imports: [RouterModule.forChild(maintaingroupRoutes)],
  exports: [RouterModule],
  declarations: [],
})
export class ResourceMainAddRoutingModule {}
