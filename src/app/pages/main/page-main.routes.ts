import { Route } from '@angular/router';
import { PageMainComponent } from './component/page-main.component'
import { ModuleMainComponent } from './component/module-main.component';
import { CmdbModuleNavComponent } from '../business/component/cmdb-module-nav.component';
import { RelaMainComponent } from './component/rela-main.component';
import { IconMainComponent } from './component/icon-main.component';
import { StoreMainComponent } from './component/store-main.component';
import { TopoMainComponent } from './component/topo-main.component';
import { ZorkPagingComponent } from '../../core/paging/component/zork-paging.component';
import { ZorkTopoComponent } from '../../core/topology/component/zork-topo.component';
import { AuthorityMainComponent } from './component/authority-main.component'



export const pageMainRoutes: Route[] = [{
    path: 'main/:id',
    component: PageMainComponent,
    children: [{
        path: '',
        redirectTo: 'business',
        pathMatch: 'full'
    }, {
        path: 'business',
        component: ModuleMainComponent
        //redirectTo: 'module-main/1/ji-zhong-jiao-yi-xi-tong',
        //pathMatch: 'full'
    }, {
        path: 'store-main',
        component: StoreMainComponent
    }, {
        path: 'rela-main',
        component: RelaMainComponent
    }, {
        path: 'icon-main',
        component: IconMainComponent
    }, {
        path: 'authority-main',
        component: AuthorityMainComponent
    }
        , {
        path: 'topo-main',
        component: TopoMainComponent,
        children: [{
            path: 'zork-paging',
            component: ZorkPagingComponent
        },
        {
            path: 'zork-topo',
            component: ZorkTopoComponent
        }]
    }
    ]
    //     {
    //         path: 'page-all',
    //         component: PageAllComponent
    //     }, {
    //         path: 'alarm-main/:id',
    //         component: AlarmRuleConfigComponent
    //     }, {
    //         path: 'index-define',
    //         component: IndexDefineComponent
    //     }, {
    //         path: 'i-monitor',
    //         component: IMonitorComponent,
    //     }, {
    //         path: 'conf-main/:id',
    //         component: ConfMainComponent,
    //         children: [{
    //             path: '',
    //             redirectTo: 'page-monitor',
    //             pathMatch: 'full'
    //         }, {
    //             path: 'page-monitor',
    //             children: [{
    //                 path: '',
    //                 redirectTo: 'page-monitor-system',
    //                 pathMatch: 'full'
    //             }, {
    //                 path: 'page-monitor-system',
    //                 component: PageMonitorSystemComponent
    //             }, {
    //                 path: 'page-monitor-metrics/:id',
    //                 component: PageMonitorMetricsComponent
    //             }, {
    //                 path: 'page-monitor-Configuration/:params',
    //                 component: MonitorConfiguration
    //             }]
    //         }]
    // }, {
    //     path: 'module-main/:id/:param',
    //     component: ModuleMainComponent,
    //     // children: [{
    //             path: '',
    //             redirectTo: 'business',
    //             pathMatch: 'full'
    //         }, {
    //             path: 'overview',
    //             component: PageOverviewComponent
    //         }, {
    //             path: 'alarm-main',
    //             component: AlarmRuleConfigComponent
    //         }, {
    //             path: 'app-arch',
    //             component: AppArchComponent
    //         }, {
    //             path: 'page-host',
    //             component: HostComponentOutletComponent,
    //             children: [{
    //                 path: '',
    //                 redirectTo: 'page-host-detail',
    //                 pathMatch: 'full'
    //             }, {
    //                 path: 'host-list',
    //                 component: PageHostComponent
    //             },
    //             {
    //                 path: 'page-host-detail',
    //                 component: PageHostDetailComponent
    //             }, {
    //                 path: 'page-metrics-history/:params',
    //                 component: PageMetricHistoryComponent
    //             }]
    //         }, {
    //             path: 'page-app-component',
    //             component: HostComponentOutletComponent,
    //             children: [{
    //                 path: '',
    //                 redirectTo: 'page-app-component-detail',
    //                 pathMatch: 'full'
    //             }, {
    //                 path: 'component-list',
    //                 component: PageAppComponentComponent
    //             }
    //                 , {
    //                 path: 'page-app-component-detail',
    //                 component: PageAppComponentDetailComponent
    //             }, {
    //                 path: 'page-metrics-history/:params',
    //                 component: PageMetricHistoryComponent
    //             }]
    //         }, {
    //             path: 'log',
    //             component: PageLogComponent
    //         }, {
    //             path: 'business',
    //             component: ModuleMainComponent
    //         },
    //         {
    //             path: 'alarm',
    //             component: AlarmConfigComponent
    //         }]
    //     }, {
    //         path: 'page-network/:params',
    //         // component: PageNetworkComponent,
    //         children: [{
    //             path: '',
    //             redirectTo: 'log',
    //             pathMatch: 'full'
    //         }, {
    //             path: 'log',
    //             component: PageLogNetworkComponent
    //         }, {
    //             path: 'alarm',
    //             component: PageAlarmNetworkComponent
    //         }]
    //     }, {
    //         path: 'component/table',
    //         component: PageTableComponent
    // }
    // ]
},
    // {
    //     path:'module-main',
    //     component:ModuleMainComponent
    // }
]