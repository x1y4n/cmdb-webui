"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var core_1 = require("@angular/core");
var forms_1 = require("@angular/forms");
var common_1 = require("@angular/common");
var page_main_component_1 = require("./component/page-main.component");
var page_main_routing_module_1 = require("./page-main.routing.module");
var cmdb_elements_module_1 = require("../../core/elements/cmdb-elements.module");
var cmdb_module_module_1 = require("../business/cmdb-module.module");
var cmdb_rela_module_1 = require("../relation/cmdb-rela.module");
var cmdb_icon_module_1 = require("../icon/cmdb-icon.module");
var topo_main_module_1 = require("../consume/topo-main.module");
var cmdb_maintain_module_1 = require("../maintain/cmdb-maintain.module");
var module_main_component_1 = require("./component/module-main.component");
var rela_main_component_1 = require("./component/rela-main.component");
var icon_main_component_1 = require("./component/icon-main.component");
var consume_main_component_1 = require("./component/consume-main.component");
var maintain_main_component_1 = require("./component/maintain-main.component");
var zork_paging_module_1 = require("../../core/paging/zork-paging.module");
var zork_topo_module_1 = require("../../core/topology/zork-topo.module");
var store_main_component_1 = require("./component/store-main.component");
var cmdb_store_module_1 = require("../storehouse/cmdb-store.module");
var cmdb_authority_module_1 = require("../authority/cmdb-authority.module");
var authority_main_component_1 = require("./component/authority-main.component");
var cmdb_instance_modify_module_1 = require("../../pages/modifyinstance/cmdb-instance-modify.module");
var auto_main_component_1 = require("./component/auto-main.component");
var cmdb_autocheck_module_1 = require("../autocheck/cmdb-autocheck.module");
// import { PermissionGuard } from './permissionGuard'
var PageMainModule = (function () {
    function PageMainModule() {
    }
    return PageMainModule;
}());
PageMainModule = __decorate([
    core_1.NgModule({
        imports: [page_main_routing_module_1.PageMainRoutingModule, cmdb_elements_module_1.CmdbElementsModule, common_1.CommonModule, cmdb_module_module_1.CmdbModuleModule, topo_main_module_1.CmdbConsumeModule, cmdb_maintain_module_1.CmdbMaintainModule, forms_1.FormsModule, zork_paging_module_1.ZorkPagingModule, zork_topo_module_1.ZorkTopoModule, cmdb_rela_module_1.CmdbRelaModule, cmdb_icon_module_1.CmdbIconModule, cmdb_store_module_1.CmdbStoreModule, cmdb_authority_module_1.CmdbAuthoritytModule, cmdb_instance_modify_module_1.CmdbInstanceModifyModule, cmdb_autocheck_module_1.CmdbAutoModule],
        exports: [page_main_component_1.PageMainComponent, module_main_component_1.ModuleMainComponent, rela_main_component_1.RelaMainComponent, icon_main_component_1.IconMainComponent, consume_main_component_1.ConsumeMainComponent, maintain_main_component_1.MaintainMainComponent, store_main_component_1.StoreMainComponent, authority_main_component_1.AuthorityMainComponent, auto_main_component_1.AutoMainComponent],
        declarations: [page_main_component_1.PageMainComponent, module_main_component_1.ModuleMainComponent, rela_main_component_1.RelaMainComponent, icon_main_component_1.IconMainComponent, consume_main_component_1.ConsumeMainComponent, maintain_main_component_1.MaintainMainComponent, store_main_component_1.StoreMainComponent, authority_main_component_1.AuthorityMainComponent, auto_main_component_1.AutoMainComponent],
        providers: []
    })
], PageMainModule);
exports.PageMainModule = PageMainModule;
//# sourceMappingURL=page-main.module.js.map