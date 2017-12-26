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
var ZorkHeadComponent = (function () {
    function ZorkHeadComponent() {
        this.logoWidth = '235px';
    }
    ZorkHeadComponent.prototype.ngOnInit = function () {
        this.userid = new Base64().decode(new cookie().getCookieValue("userID"));
    };
    return ZorkHeadComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], ZorkHeadComponent.prototype, "logoWidth", void 0);
ZorkHeadComponent = __decorate([
    core_1.Component({
        selector: 'zork-head',
        templateUrl: './../view/zork-head.component.html'
    })
], ZorkHeadComponent);
exports.ZorkHeadComponent = ZorkHeadComponent;
//# sourceMappingURL=zork-head.component.js.map