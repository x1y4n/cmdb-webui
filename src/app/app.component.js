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
var AppComponent = (function () {
    function AppComponent(router) {
        this.router = router;
        this.display = "none";
    }
    AppComponent.prototype.getStyles = function () {
        var style = {
            "display": this.display
        };
        return style;
    };
    AppComponent.prototype.onLogin = function (show) {
        if (show) {
            this.display = '';
        }
        else {
            this.display = 'none';
        }
    };
    AppComponent.prototype.ngOnInit = function () {
        var user = new cookie().getCookieValue("userName");
        if (user != '') {
            this.display = '';
            this.showLogin = false;
        }
        else {
            this.display = 'none';
            this.showLogin = true;
            this.router.navigate(['/login']);
        }
    };
    return AppComponent;
}());
AppComponent = __decorate([
    core_1.Component({
        selector: 'zork-app',
        templateUrl: "./app.component.html",
        styles: ['.height100{height:100%}']
    }),
    __metadata("design:paramtypes", [router_1.Router])
], AppComponent);
exports.AppComponent = AppComponent;
//# sourceMappingURL=app.component.js.map