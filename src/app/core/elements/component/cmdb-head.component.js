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
var cmdb_service_service_1 = require("../../service/cmdb-service.service");
var CmdbHeadComponent = (function () {
    function CmdbHeadComponent(service) {
        this.service = service;
        this.logoWidth = '235px';
    }
    CmdbHeadComponent.prototype.ngOnInit = function () {
        this.userid = new Base64().decode(new cookie().getCookieValue("userID"));
    };
    return CmdbHeadComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbHeadComponent.prototype, "logoWidth", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbHeadComponent.prototype, "navToggle", void 0);
CmdbHeadComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-head',
        templateUrl: './../view/cmdb-head.component.html'
    }),
    __metadata("design:paramtypes", [cmdb_service_service_1.CmdbService])
], CmdbHeadComponent);
exports.CmdbHeadComponent = CmdbHeadComponent;
//# sourceMappingURL=cmdb-head.component.js.map