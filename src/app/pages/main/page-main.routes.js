"use strict";
var page_main_component_1 = require("./component/page-main.component");
var module_main_component_1 = require("./component/module-main.component");
var rela_main_component_1 = require("./component/rela-main.component");
var icon_main_component_1 = require("./component/icon-main.component");
var topo_main_component_1 = require("./component/topo-main.component");
var zork_paging_component_1 = require("../../core/paging/component/zork-paging.component");
var zork_topo_component_1 = require("../../core/topology/component/zork-topo.component");
exports.pageMainRoutes = [{
        path: 'main/:id',
        component: page_main_component_1.PageMainComponent,
        children: [{
                path: '',
                redirectTo: 'business',
                pathMatch: 'full'
            }, {
                path: 'business',
                component: module_main_component_1.ModuleMainComponent
            }, {
                path: 'rela-main',
                component: rela_main_component_1.RelaMainComponent
            }, {
                path: 'icon-main',
                component: icon_main_component_1.IconMainComponent
            },
            {
                path: 'topo-main',
                component: topo_main_component_1.TopoMainComponent,
                children: [{
                        path: 'zork-paging',
                        component: zork_paging_component_1.ZorkPagingComponent
                    },
                    {
                        path: 'zork-topo',
                        component: zork_topo_component_1.ZorkTopoComponent
                    }]
            }
        ]
    },
];
//# sourceMappingURL=page-main.routes.js.map