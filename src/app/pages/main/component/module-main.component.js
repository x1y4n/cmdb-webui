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
var ModuleMainComponent = (function () {
    function ModuleMainComponent(activatedRoute) {
        this.activatedRoute = activatedRoute;
    }
    ModuleMainComponent.prototype.ngOnInit = function () {
    };
    ModuleMainComponent.prototype.ngAfterViewInit = function () {
    };
    //子给父
    ModuleMainComponent.prototype.tabClick = function (tabInfos) {
        this.tabInfos = tabInfos;
    };
    //当修改模型信息后需要刷新页面
    ModuleMainComponent.prototype.moduleInfoChange = function (isRefresh) {
        this.isRefresh = isRefresh;
    };
    //实例数据改动 树刷新
    ModuleMainComponent.prototype.instanceChange = function (num) {
        this.refreshTree = num;
    };
    return ModuleMainComponent;
}());
ModuleMainComponent = __decorate([
    core_1.Component({
        selector: 'module-main',
        templateUrl: './../view/module-main.component.html',
        styleUrls: ['./style.css']
    }),
    __metadata("design:paramtypes", [router_1.ActivatedRoute])
], ModuleMainComponent);
exports.ModuleMainComponent = ModuleMainComponent;
//# sourceMappingURL=module-main.component.js.map