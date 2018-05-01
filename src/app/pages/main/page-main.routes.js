"use strict";
var page_main_component_1 = require("./component/page-main.component");
var module_main_component_1 = require("./component/module-main.component");
var rela_main_component_1 = require("./component/rela-main.component");
var icon_main_component_1 = require("./component/icon-main.component");
var cmdb_frontpage_component_1 = require("../frontpage/component/cmdb-frontpage.component");
var cmdb_autocheck_routes_1 = require("../autocheck/cmdb-autocheck.routes");
var store_main_component_1 = require("./component/store-main.component");
var consume_main_component_1 = require("./component/consume-main.component");
var maintain_main_component_1 = require("./component/maintain-main.component");
var authority_main_component_1 = require("./component/authority-main.component");
var auto_main_component_1 = require("./component/auto-main.component");
exports.pageMainRoutes = [{
        path: 'main',
        component: page_main_component_1.PageMainComponent,
        children: [{
                path: '',
                redirectTo: 'front-page',
                pathMatch: 'full'
            }, {
                path: 'business',
                component: module_main_component_1.ModuleMainComponent
            },
            {
                path: 'store-main',
                component: store_main_component_1.StoreMainComponent
            },
            {
                path: 'rela-main',
                component: rela_main_component_1.RelaMainComponent
            },
            {
                path: 'icon-main',
                component: icon_main_component_1.IconMainComponent
            },
            {
                path: 'authority-main',
                component: authority_main_component_1.AuthorityMainComponent
            },
            {
                path: 'auto-main',
                component: auto_main_component_1.AutoMainComponent,
                children: cmdb_autocheck_routes_1.cmdbAutoCheckRoutes.slice()
            },
            {
                path: 'front-page',
                component: cmdb_frontpage_component_1.CmdbFrontPageComponent
            },
            {
                path: 'consume',
                component: consume_main_component_1.ConsumeMainComponent
            }, {
                path: 'maintain',
                component: maintain_main_component_1.MaintainMainComponent
            }
        ]
    },
];
//# sourceMappingURL=page-main.routes.js.map