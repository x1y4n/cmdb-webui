import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";
import { RouterModule } from "@angular/router";
import { CmdbService } from "../../core/service/cmdb-service.service";
import { PublicComponent } from "./component/public.component";
import { ZorkPagingModule } from "../../core/paging/zork-paging.module";
import { keysPipe } from "./public.pipe";
import { TimelineModule } from "../../core/timeline/timeline.module";
import { HtmlPipe } from "./htmlPipe.pipe";
import { highLightPipe } from "./highlightPipe.pipe";
import { PublicRoutingModule } from "./public-routing.module";
import { NgZorroAntdModule } from "ng-zorro-antd";

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    HttpModule,
    ZorkPagingModule,
    TimelineModule,
    PublicRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
  ],
  declarations: [PublicComponent, keysPipe, HtmlPipe, highLightPipe],
  providers: [CmdbService],
})
export class PublicModule {}
