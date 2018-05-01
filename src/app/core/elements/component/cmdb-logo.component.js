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
var CmdbLogoComponent = (function () {
    // resizeEvent:any
    function CmdbLogoComponent(service) {
        this.service = service;
        //收缩flag 1显示 2收缩
        this.flag = 1;
        this.open = true;
    }
    CmdbLogoComponent.prototype.ngOnInit = function () {
        // this.tempWidth = this.width;
        // this.resizeEvent = document.createEvent('Event');
        // this.resizeEvent.initEvent('resize') 
    };
    CmdbLogoComponent.prototype.ngOnChanges = function (change) {
        var _this = this;
        if (change['navToggle'].firstChange) {
            this.flag = 1;
            var logos = document.getElementById("logos");
            logos.style.width = '226px';
        }
        else {
            var logos = document.getElementById("logos");
            logos.style.width = (this.flag == 1) ? '0px' : '226px';
            setTimeout(function () {
                _this.flag == 1 ? _this.flag = 2 : _this.flag = 1;
            }, 0);
        }
    };
    return CmdbLogoComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbLogoComponent.prototype, "navToggle", void 0);
CmdbLogoComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-logo',
        templateUrl: './../view/cmdb-logo.component.html',
        styleUrls: ['./style.css']
    }),
    __metadata("design:paramtypes", [cmdb_service_service_1.CmdbService])
], CmdbLogoComponent);
exports.CmdbLogoComponent = CmdbLogoComponent;
//# sourceMappingURL=cmdb-logo.component.js.map