import { Route, ActivatedRoute } from '@angular/router';
import { PageMainComponent } from './component/page-main.component'
import { ModuleMainComponent } from './component/module-main.component';
import { CmdbModuleNavComponent } from '../business/component/cmdb-module-nav.component';
import { RelaMainComponent } from './component/rela-main.component';
import { IconMainComponent } from './component/icon-main.component';
import { CmdbFrontPageComponent } from '../frontpage/component/cmdb-frontpage.component'
import { StoreMainComponent } from './component/store-main.component';
import { ConsumeMainComponent } from './component/consume-main.component';
import { MaintainMainComponent } from './component/maintain-main.component';
import { ZorkPagingComponent } from '../../core/paging/component/zork-paging.component';
import { ZorkTopoComponent } from '../../core/topology/component/zork-topo.component';
import { AuthorityMainComponent } from './component/authority-main.component'
import { PermissionGuard } from './permissionGuard'



export const pageMainRoutes: Route[] = [{
    path: 'main/:id',
    component: PageMainComponent,
    children: [{
        path: '',
        redirectTo: 'front-page',
        // canActivate: [PermissionGuard],
        pathMatch: 'full'
    }, {
        path: '',
        redirectTo: 'maintain',
        // canActivate: [PermissionGuard],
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
    }, {
        path: 'icon-main',
        component: IconMainComponent
    },
    {
        path: 'authority-main',
        component: AuthorityMainComponent
    },
    // {
    //     path: 'help-main',
    //     component: 
    // },
    {
        path: 'front-page',
        component: CmdbFrontPageComponent
    },
    {
        path: 'consume',
        component: ConsumeMainComponent
    }, {
        path: 'maintain',
        component: MaintainMainComponent
    }

    ]

},
]