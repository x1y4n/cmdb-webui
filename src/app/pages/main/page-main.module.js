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
var module_main_component_1 = require("./component/module-main.component");
var rela_main_component_1 = require("./component/rela-main.component");
var icon_main_component_1 = require("./component/icon-main.component");
var topo_main_component_1 = require("./component/topo-main.component");
var zork_paging_module_1 = require("../../core/paging/zork-paging.module");
var zork_topo_component_1 = require("../../core/topology/component/zork-topo.component");
var PageMainModule = (function () {
    function PageMainModule() {
    }
    return PageMainModule;
}());
PageMainModule = __decorate([
    core_1.NgModule({
        imports: [page_main_routing_module_1.PageMainRoutingModule, cmdb_elements_module_1.CmdbElementsModule, common_1.CommonModule, cmdb_module_module_1.CmdbModuleModule, forms_1.FormsModule, zork_paging_module_1.ZorkPagingModule, cmdb_rela_module_1.CmdbRelaModule],
        exports: [page_main_component_1.PageMainComponent, module_main_component_1.ModuleMainComponent, rela_main_component_1.RelaMainComponent, icon_main_component_1.IconMainComponent, topo_main_component_1.TopoMainComponent, zork_topo_component_1.ZorkTopoComponent],
        declarations: [page_main_component_1.PageMainComponent, module_main_component_1.ModuleMainComponent, rela_main_component_1.RelaMainComponent, icon_main_component_1.IconMainComponent, topo_main_component_1.TopoMainComponent, zork_topo_component_1.ZorkTopoComponent],
        providers: []
    })
], PageMainModule);
exports.PageMainModule = PageMainModule;
//# sourceMappingURL=page-main.module.js.map