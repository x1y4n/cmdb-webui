import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NgZorroAntdModule } from "ng-zorro-antd";
import { CmdbFooterComponent } from "./component/cmdb-footer.component";
import { CmdbHeadComponent } from "./component/cmdb-head.component";
import { CmdbLogoComponent } from "./component/cmdb-logo.component";
import { CmdbNavComponent } from "./component/cmdb-nav.component";
import { CmdbTopMenuComponent } from "./component/cmdb-top-menu.component";
import { HomeModule } from "../../pages/main/home/home.module";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CmdbService } from "../service/cmdb-service.service";
@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    NgZorroAntdModule,
    HomeModule,
  ],
  declarations: [
    CmdbFooterComponent,
    CmdbHeadComponent,
    CmdbLogoComponent,
    CmdbTopMenuComponent,
    CmdbNavComponent,
  ],
  exports: [
    CmdbFooterComponent,
    CmdbHeadComponent,
    CmdbLogoComponent,
    CmdbTopMenuComponent,
    CmdbNavComponent,
  ],
  providers: [CmdbService],
})
export class CmdbElementsModule {}
