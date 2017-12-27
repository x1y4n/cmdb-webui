"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var zork_footer_component_1 = require("./component/zork-footer.component");
var zork_head_component_1 = require("./component/zork-head.component");
var zork_logo_component_1 = require("./component/zork-logo.component");
var cmdb_nav_component_1 = require("./component/cmdb-nav.component");
var zork_top_menu_component_1 = require("./component/zork-top-menu.component");
var router_1 = require("@angular/router");
var forms_1 = require("@angular/forms");
var ZorkElementsModule = (function () {
    function ZorkElementsModule() {
    }
    return ZorkElementsModule;
}());
ZorkElementsModule = __decorate([
    core_1.NgModule({
        imports: [common_1.CommonModule, router_1.RouterModule, forms_1.FormsModule],
        declarations: [zork_footer_component_1.ZorkFooterComponent, zork_head_component_1.ZorkHeadComponent, zork_logo_component_1.ZorkLogoComponent, zork_top_menu_component_1.ZorkTopMenuComponent, cmdb_nav_component_1.CmdbNavComponent],
        exports: [zork_footer_component_1.ZorkFooterComponent, zork_head_component_1.ZorkHeadComponent, zork_logo_component_1.ZorkLogoComponent, zork_top_menu_component_1.ZorkTopMenuComponent, cmdb_nav_component_1.CmdbNavComponent],
        providers: []
    })
], ZorkElementsModule);
exports.ZorkElementsModule = ZorkElementsModule;
//# sourceMappingURL=zork-elements.module.js.map