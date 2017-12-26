"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var core_1 = require("@angular/core");
var platform_browser_1 = require("@angular/platform-browser");
var http_1 = require("@angular/http");
var common_1 = require("@angular/common");
var app_routing_module_1 = require("./app-routing.module");
var app_component_1 = require("./app.component");
var page_main_module_1 = require("./pages/main/page-main.module");
var cmdb_login_module_1 = require("./core/login/cmdb-login.module");
var cmdb_elements_module_1 = require("./core/elements/cmdb-elements.module");
var cmdb_module_module_1 = require("./pages/business/cmdb-module.module");
var cmdb_rela_module_1 = require("./pages/relation/cmdb-rela.module");
var AppModule = (function () {
    function AppModule() {
    }
    return AppModule;
}());
AppModule = __decorate([
    core_1.NgModule({
        imports: [
            platform_browser_1.BrowserModule,
            cmdb_elements_module_1.CmdbElementsModule,
            http_1.HttpModule,
            http_1.JsonpModule,
            page_main_module_1.PageMainModule,
            cmdb_login_module_1.CmdbLoginModule,
            cmdb_module_module_1.CmdbModuleModule,
            app_routing_module_1.AppRoutingModule,
            cmdb_rela_module_1.CmdbRelaModule
        ],
        declarations: [app_component_1.AppComponent],
        providers: [platform_browser_1.Title, { provide: common_1.LocationStrategy, useClass: common_1.HashLocationStrategy }],
        bootstrap: [app_component_1.AppComponent]
    })
], AppModule);
exports.AppModule = AppModule;
//# sourceMappingURL=app.module.js.map