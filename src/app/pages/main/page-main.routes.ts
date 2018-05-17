import { Route, ActivatedRoute } from '@angular/router';
import { PageMainComponent } from './component/page-main.component'
import { ModuleMainComponent } from './component/module-main.component';
import { CmdbModuleNavComponent } from '../business/component/cmdb-module-nav.component';
import { RelaMainComponent } from './component/rela-main.component';
import { IconMainComponent } from './component/icon-main.component';
import { CmdbFrontPageComponent } from '../frontpage/component/cmdb-frontpage.component'
import { cmdbAutoCheckRoutes } from '../autocheck/cmdb-autocheck.routes'
import { StoreMainComponent } from './component/store-main.component';
import { ConsumeMainComponent } from './component/consume-main.component';
import { MaintainMainComponent } from './component/maintain-main.component';
import { ZorkPagingComponent } from '../../core/paging/component/zork-paging.component';
import { ZorkTopoComponent } from '../../core/topology/component/zork-topo.component';
import { AuthorityMainComponent } from './component/authority-main.component'
import { AutoMainComponent } from './component/auto-main.component'
import { PublicComponent } from '../public/component/public.component'


export const pageMainRoutes: Route[] = [{
    path: 'main',
    component: PageMainComponent,
    children: [{
        path: '',
        redirectTo: 'front-page',
        pathMatch: 'full'
    }, {
        path: 'business',
        component: ModuleMainComponent
        //redirectTo: 'module-main/1/ji-zhong-jiao-yi-xi-tong',
        //pathMatch: 'full'
    },
    {
        path: 'store-main',
        component: StoreMainComponent
    },
    {
        path: 'rela-main',
        component: RelaMainComponent
    },
    {
        path: 'icon-main',
        component: IconMainComponent
    },
    {
        path: 'authority-main',
        component: AuthorityMainComponent
    },
    {
        path: 'auto-main',
        component: AutoMainComponent,
        children: [
            ...cmdbAutoCheckRoutes
        ]
    },
    {
        path: 'front-page',
        loadChildren: 'app/pages/frontpage/cmdb-frontpage.module#CmdbFrontPageModule'
    },
    {
        path: 'consume',
        component: ConsumeMainComponent
    }, {
        path: 'maintain',
        component: MaintainMainComponent
    }, {
        path: 'global-search',
        component: PublicComponent
    }]
}]