import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PageMainComponent } from './component/page-main.component';
import { PageMainRoutingModule } from './page-main.routing.module';
import { CmdbElementsModule } from '../../core/elements/cmdb-elements.module';
import { CmdbModuleModule } from '../business/cmdb-module.module';
import { CmdbRelaModule } from '../relation/cmdb-rela.module';
import { CmdbIconModule } from '../icon/cmdb-icon.module'
import { CmdbConsumeModule } from '../consume/topo-main.module'
import { CmdbMaintainModule } from '../maintain/cmdb-maintain.module'
import { ModuleMainComponent } from './component/module-main.component';
import { RelaMainComponent } from './component/rela-main.component';
import { IconMainComponent } from './component/icon-main.component';
import { ConsumeMainComponent } from './component/consume-main.component';
import { MaintainMainComponent } from './component/maintain-main.component';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module';
import { StoreMainComponent } from './component/store-main.component';
import { CmdbStoreModule } from '../storehouse/cmdb-store.module';
import { CmdbAuthoritytModule } from '../authority/cmdb-authority.module'
import { AuthorityMainComponent } from './component/authority-main.component'
import { CmdbInstanceModifyModule } from '../../pages/modifyinstance/cmdb-instance-modify.module';
import { AutoMainComponent } from './component/auto-main.component'
import { CmdbAutoModule } from '../autocheck/cmdb-autocheck.module';
import { PublicModule } from '../public/public.module'
// import { PermissionGuard } from './permissionGuard'



@NgModule({
    imports: [PageMainRoutingModule, CmdbElementsModule, CommonModule, CmdbModuleModule, CmdbConsumeModule, CmdbMaintainModule, FormsModule, ZorkPagingModule, ZorkTopoModule, CmdbRelaModule, CmdbIconModule, CmdbStoreModule, CmdbAuthoritytModule, CmdbInstanceModifyModule, CmdbAutoModule, PublicModule],
    exports: [PageMainComponent, ModuleMainComponent, RelaMainComponent, IconMainComponent, ConsumeMainComponent, MaintainMainComponent, StoreMainComponent, AuthorityMainComponent, AutoMainComponent],
    declarations: [PageMainComponent, ModuleMainComponent, RelaMainComponent, IconMainComponent, ConsumeMainComponent, MaintainMainComponent, StoreMainComponent, AuthorityMainComponent, AutoMainComponent],
    providers: []
})
export class PageMainModule { }
