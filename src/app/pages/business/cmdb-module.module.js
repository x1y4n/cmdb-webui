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
var ng2_file_upload_1 = require("ng2-file-upload");
var cmdb_module_component_1 = require("./component/cmdb-module.component");
var cmdb_module_nav_component_1 = require("./component/cmdb-module-nav.component");
var cmdb_service_service_1 = require("../../core/service/cmdb-service.service");
var zork_paging_module_1 = require("../../core/paging/zork-paging.module");
var zork_topo_module_1 = require("../../core/topology/zork-topo.module");
var sel_table_module_1 = require("../../core/selTable/sel-table.module");
var timeline_module_1 = require("../../core/timeline/timeline.module");
var dropdown_module_1 = require("../../core/dropdown/dropdown.module");
// import { CmdbModuleInsComponent } from './component/cmdb-module-ins.component'
var CmdbModuleModule = (function () {
    function CmdbModuleModule() {
    }
    return CmdbModuleModule;
}());
CmdbModuleModule = __decorate([
    core_1.NgModule({
        imports: [common_1.CommonModule, router_1.RouterModule, forms_1.FormsModule, timeline_module_1.TimelineModule, dropdown_module_1.CmdbDropDownModule, http_1.HttpModule, zork_paging_module_1.ZorkPagingModule, ng2_file_upload_1.FileUploadModule, zork_topo_module_1.ZorkTopoModule, sel_table_module_1.SelTableModule],
        exports: [cmdb_module_nav_component_1.CmdbModuleNavComponent, cmdb_module_component_1.CmdbModuleComponent],
        declarations: [cmdb_module_nav_component_1.CmdbModuleNavComponent, cmdb_module_component_1.CmdbModuleComponent],
        providers: [cmdb_service_service_1.CmdbService],
    })
], CmdbModuleModule);
exports.CmdbModuleModule = CmdbModuleModule;
//# sourceMappingURL=cmdb-module.module.js.map