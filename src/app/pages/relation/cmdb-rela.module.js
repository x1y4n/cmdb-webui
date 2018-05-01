"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var http_1 = require("@angular/http");
var router_1 = require("@angular/router");
var cmdb_rela_nav_component_1 = require("./component/cmdb-rela-nav.component");
var cmdb_rela_component_1 = require("./component/cmdb-rela.component");
var cmdb_service_service_1 = require("../../core/service/cmdb-service.service");
var zork_paging_module_1 = require("../../core/paging/zork-paging.module");
var rela_service_service_1 = require("./rela-service.service");
var CmdbRelaModule = (function () {
    function CmdbRelaModule() {
    }
    return CmdbRelaModule;
}());
CmdbRelaModule = __decorate([
    core_1.NgModule({
        imports: [common_1.CommonModule, router_1.RouterModule, forms_1.FormsModule, http_1.HttpModule, zork_paging_module_1.ZorkPagingModule],
        exports: [cmdb_rela_nav_component_1.CmdbRelaNavComponent, cmdb_rela_component_1.CmdbRelaComponent],
        declarations: [cmdb_rela_nav_component_1.CmdbRelaNavComponent, cmdb_rela_component_1.CmdbRelaComponent],
        providers: [cmdb_service_service_1.CmdbService, rela_service_service_1.RelaService]
    })
], CmdbRelaModule);
exports.CmdbRelaModule = CmdbRelaModule;
//# sourceMappingURL=cmdb-rela.module.js.map