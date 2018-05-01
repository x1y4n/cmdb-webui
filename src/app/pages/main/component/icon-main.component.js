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
var cmdb_service_service_1 = require("../../../core/service/cmdb-service.service");
var IconMainComponent = (function () {
    function IconMainComponent(router, CmdbService, route) {
        this.router = router;
        this.CmdbService = CmdbService;
        this.route = route;
        //icon是否变动 传组id
        this.iconInfo = {};
    }
    IconMainComponent.prototype.ngOnInit = function () { };
    //子给父
    IconMainComponent.prototype.tabChange = function (tabInfo) {
        this.tabInfo = tabInfo;
    };
    IconMainComponent.prototype.iconChange = function (iconInfo) {
        this.iconInfo = iconInfo;
    };
    return IconMainComponent;
}());
IconMainComponent = __decorate([
    core_1.Component({
        selector: 'icon-main',
        templateUrl: './../view/icon-main.component.html',
        styleUrls: ['./style.css']
    }),
    __metadata("design:paramtypes", [router_1.Router, cmdb_service_service_1.CmdbService, router_1.ActivatedRoute])
], IconMainComponent);
exports.IconMainComponent = IconMainComponent;
//# sourceMappingURL=icon-main.component.js.map