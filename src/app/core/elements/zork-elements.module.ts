import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZorkMenuComponent } from './component/zork-menu.component';
import { ZorkFooterComponent } from './component/zork-footer.component';
import { ZorkHeadComponent } from './component/zork-head.component';
import { ZorkLogoComponent } from './component/zork-logo.component';
import { CmdbNavComponent} from './component/cmdb-nav.component'
import { ZorkTopMenuComponent } from './component/zork-top-menu.component';
import { ZorkCrumbComponent } from './component/zork-crumb.component';
import { RouterModule } from '@angular/router'
import { FormsModule } from '@angular/forms'

@NgModule({
    imports: [ CommonModule,RouterModule, FormsModule ],
    declarations: [ZorkMenuComponent, ZorkFooterComponent, ZorkHeadComponent, ZorkLogoComponent, ZorkTopMenuComponent, ZorkCrumbComponent,CmdbNavComponent ],
    exports:[ ZorkMenuComponent, ZorkFooterComponent, ZorkHeadComponent, ZorkLogoComponent, ZorkTopMenuComponent, ZorkCrumbComponent,CmdbNavComponent ],
    providers:[]
})
export class ZorkElementsModule {

}