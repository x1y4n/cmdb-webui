"use strict";
var page_login_component_1 = require("./component/page-login.component");
exports.routes = [
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: page_login_component_1.PageloginComponent
    }
];
//# sourceMappingURL=page-login.routes.js.map