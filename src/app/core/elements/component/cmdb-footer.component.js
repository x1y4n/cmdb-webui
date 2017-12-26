"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var core_1 = require("@angular/core");
var CmdbFooterComponent = (function () {
    function CmdbFooterComponent() {
    }
    CmdbFooterComponent.prototype.toTop = function () {
        $("html,body").animate({ scrollTop: 0 }, 500);
    };
    return CmdbFooterComponent;
}());
CmdbFooterComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-footer',
        templateUrl: './../view/cmdb-footer.component.html'
    })
], CmdbFooterComponent);
exports.CmdbFooterComponent = CmdbFooterComponent;
//# sourceMappingURL=cmdb-footer.component.js.map