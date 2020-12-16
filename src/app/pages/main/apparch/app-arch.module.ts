import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AppArchComponent } from "./component/app-arch.component";
import { AppArchRoutingModule } from "./app-arch-routing.module";

@NgModule({
  imports: [CommonModule, AppArchRoutingModule],
  declarations: [AppArchComponent],
})
export class AppArchModule {}
