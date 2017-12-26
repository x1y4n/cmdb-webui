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
var platform_browser_1 = require("@angular/platform-browser");
var cmdb_service_service_1 = require("../../../core/service/cmdb-service.service");
var router_1 = require("@angular/router");
var CmdbRelaNavComponent = (function () {
    function CmdbRelaNavComponent(router, sanitizer, route, CmdbService) {
        this.router = router;
        this.sanitizer = sanitizer;
        this.route = route;
        this.CmdbService = CmdbService;
        this.allRela = [];
    }
    CmdbRelaNavComponent.prototype.ngOnInit = function () {
    };
    //获取所有关系类型
    CmdbRelaNavComponent.prototype.getAllRela = function () {
        var _this = this;
        var url = 'ralationship/getRalationshipTypeList.do';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.allRela = data['data'];
            }
        });
    };
    return CmdbRelaNavComponent;
}());
CmdbRelaNavComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-rela-nav',
        templateUrl: './../view/cmdb-rela-nav.component.html',
        styles: ["\n    \n    "]
    }),
    __metadata("design:paramtypes", [router_1.Router, platform_browser_1.DomSanitizer, router_1.ActivatedRoute, cmdb_service_service_1.CmdbService])
], CmdbRelaNavComponent);
exports.CmdbRelaNavComponent = CmdbRelaNavComponent;
//# sourceMappingURL=cmdb-rela-nav.component.js.map