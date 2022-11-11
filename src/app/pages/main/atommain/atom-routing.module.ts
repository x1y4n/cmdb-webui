import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AtomComponent } from "./component/atom.component";

const testRoutes: Routes = [
  { path: "", component: AtomComponent },
];

@NgModule({
  imports: [RouterModule.forChild(testRoutes)],
  exports: [RouterModule],
  declarations: [],
})
export class TestRoutingModule {}
