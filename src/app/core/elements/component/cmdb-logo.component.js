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
var CmdbLogoComponent = (function () {
    // resizeEvent:any
    function CmdbLogoComponent() {
        this.width = '90px';
        this.open = true;
    }
    CmdbLogoComponent.prototype.ngOnInit = function () {
        this.tempWidth = this.width;
        // this.resizeEvent = document.createEvent('Event');
        // this.resizeEvent.initEvent('resize') 
    };
    // toggleLogo() {
    //     this.open = !this.open;
    //     if(this.width != this.tempWidth) {
    //         this.width = this.tempWidth;
    //     }else {
    //         this.width = '45px'
    //     }
    //     // document.dispatchEvent(this.resizeEvent);
    // }
    CmdbLogoComponent.prototype.ngOnChanges = function () {
    };
    return CmdbLogoComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbLogoComponent.prototype, "width", void 0);
CmdbLogoComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-logo',
        templateUrl: './../view/cmdb-logo.component.html'
    }),
    __metadata("design:paramtypes", [])
], CmdbLogoComponent);
exports.CmdbLogoComponent = CmdbLogoComponent;
//# sourceMappingURL=cmdb-logo.component.js.map