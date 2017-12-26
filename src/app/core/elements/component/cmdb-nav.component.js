"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var core_1 = require("@angular/core");
var router_1 = require("@angular/router");
var cmdb_service_service_1 = require("../../service/cmdb-service.service");
var CmdbNavComponent = (function () {
    function CmdbNavComponent(router, CmdbService, route) {
        this.router = router;
        this.CmdbService = CmdbService;
        this.route = route;
        this.tabs = [{
                name: '模型管理',
                // icon:'fa fa-area-chart',
                link: 'business'
            }, {
                name: '关系管理',
                // icon:'fa fa-tv',
                link: 'rela-main'
            },
            {
                name: '图标管理',
                // icon:'fa fa-tv',
                link: 'icon-main'
            },
            {
                name: '拓扑管理',
                // icon:'fa fa-tv',
                link: 'topo-main'
            },
        ];
    }
    CmdbNavComponent.prototype.ngOnInit = function () { };
    return CmdbNavComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", String)
], CmdbNavComponent.prototype, "url", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbNavComponent.prototype, "id", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Array)
], CmdbNavComponent.prototype, "tabs", void 0);
CmdbNavComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-nav',
        templateUrl: './../view/cmdb-nav.component.html'
    }),
    __metadata("design:paramtypes", [router_1.Router, cmdb_service_service_1.CmdbService, router_1.ActivatedRoute])
], CmdbNavComponent);
exports.CmdbNavComponent = CmdbNavComponent;
//# sourceMappingURL=cmdb-nav.component.js.map