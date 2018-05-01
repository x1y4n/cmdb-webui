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
var ng2_file_upload_1 = require("ng2-file-upload");
var page_main_module_1 = require("./pages/main/page-main.module");
var cmdb_login_module_1 = require("./core/login/cmdb-login.module");
var cmdb_elements_module_1 = require("./core/elements/cmdb-elements.module");
var cmdb_module_module_1 = require("./pages/business/cmdb-module.module");
var cmdb_rela_module_1 = require("./pages/relation/cmdb-rela.module");
var cmdb_icon_module_1 = require("./pages/icon/cmdb-icon.module");
var dynamic_module_1 = require("./core/dynamic/dynamic.module");
var topo_main_module_1 = require("./pages/consume/topo-main.module");
var cmdb_maintain_module_1 = require("./pages/maintain/cmdb-maintain.module");
var cmdb_table_module_1 = require("./core/table/cmdb-table.module");
var cmdb_chart_module_1 = require("./core/chart/cmdb-chart.module");
var multiselect_module_1 = require("./core/multiselect/multiselect.module");
var cmdb_multiselect_module_1 = require("./core/cmdbmultiselect/cmdb-multiselect.module");
var timeline_module_1 = require("./core/timeline/timeline.module");
var sel_table_module_1 = require("./core/selTable/sel-table.module");
var cmdb_tree_module_1 = require("./core/tree/cmdb-tree.module");
var simple_nav_module_1 = require("./core/simpNav/simple-nav.module");
var cmdb_filter_module_1 = require("./core/pipe/cmdb-filter.module");
var dropdown_module_1 = require("./core/dropdown/dropdown.module");
var cmdb_instance_modify_module_1 = require("./pages/modifyinstance/cmdb-instance-modify.module");
var cmdb_frontpage_module_1 = require("./pages/frontpage/cmdb-frontpage.module");
var cmdb_autocheck_module_1 = require("./pages/autocheck/cmdb-autocheck.module");
var cmdb_step_module_1 = require("./core/step/cmdb-step.module");
var codeMirror_module_1 = require("./core/codeMirror/codeMirror.module");
var cron_module_1 = require("./core/cron/cron.module");
// import { PermissionGuard } from './pages/main/permissionGuard'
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
            ng2_file_upload_1.FileUploadModule,
            page_main_module_1.PageMainModule,
            cmdb_login_module_1.CmdbLoginModule,
            cmdb_module_module_1.CmdbModuleModule,
            cmdb_rela_module_1.CmdbRelaModule,
            cmdb_icon_module_1.CmdbIconModule,
            dynamic_module_1.DynamicModule,
            cmdb_table_module_1.CmdbTableModule,
            cmdb_chart_module_1.CmdbChartModule,
            multiselect_module_1.MultiselectModule,
            cmdb_multiselect_module_1.CmdbMultiSelectModule,
            timeline_module_1.TimelineModule,
            topo_main_module_1.CmdbConsumeModule,
            cmdb_maintain_module_1.CmdbMaintainModule,
            cmdb_tree_module_1.CmdbTreeModule,
            simple_nav_module_1.SimpleNavtModule,
            sel_table_module_1.SelTableModule,
            cmdb_filter_module_1.SearchPipeModule,
            dropdown_module_1.CmdbDropDownModule,
            cmdb_instance_modify_module_1.CmdbInstanceModifyModule,
            cmdb_frontpage_module_1.CmdbFrontPageModule,
            cmdb_autocheck_module_1.CmdbAutoModule,
            app_routing_module_1.AppRoutingModule,
            cmdb_step_module_1.CmdbStepModule,
            codeMirror_module_1.CodeMirrorModule,
            cron_module_1.CronModule
        ],
        declarations: [app_component_1.AppComponent],
        providers: [platform_browser_1.Title, { provide: common_1.LocationStrategy, useClass: common_1.HashLocationStrategy }],
        bootstrap: [app_component_1.AppComponent]
    })
], AppModule);
exports.AppModule = AppModule;
//# sourceMappingURL=app.module.js.map