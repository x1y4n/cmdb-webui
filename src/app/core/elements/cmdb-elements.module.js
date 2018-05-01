"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var cmdb_footer_component_1 = require("./component/cmdb-footer.component");
var cmdb_head_component_1 = require("./component/cmdb-head.component");
var cmdb_logo_component_1 = require("./component/cmdb-logo.component");
var cmdb_nav_component_1 = require("./component/cmdb-nav.component");
var cmdb_top_menu_component_1 = require("./component/cmdb-top-menu.component");
var router_1 = require("@angular/router");
var forms_1 = require("@angular/forms");
var cmdb_service_service_1 = require("../service/cmdb-service.service");
var CmdbElementsModule = (function () {
    function CmdbElementsModule() {
    }
    return CmdbElementsModule;
}());
CmdbElementsModule = __decorate([
    core_1.NgModule({
        imports: [common_1.CommonModule, router_1.RouterModule, forms_1.FormsModule],
        declarations: [cmdb_footer_component_1.CmdbFooterComponent, cmdb_head_component_1.CmdbHeadComponent, cmdb_logo_component_1.CmdbLogoComponent, cmdb_top_menu_component_1.CmdbTopMenuComponent, cmdb_nav_component_1.CmdbNavComponent],
        exports: [cmdb_footer_component_1.CmdbFooterComponent, cmdb_head_component_1.CmdbHeadComponent, cmdb_logo_component_1.CmdbLogoComponent, cmdb_top_menu_component_1.CmdbTopMenuComponent, cmdb_nav_component_1.CmdbNavComponent],
        providers: [cmdb_service_service_1.CmdbService]
    })
], CmdbElementsModule);
exports.CmdbElementsModule = CmdbElementsModule;
//# sourceMappingURL=cmdb-elements.module.js.map