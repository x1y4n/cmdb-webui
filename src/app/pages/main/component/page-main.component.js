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
var PageMainComponent = (function () {
    function PageMainComponent(route) {
        this.route = route;
        this.id = '';
        //传递navstyle
        this.navChange = true;
    }
    PageMainComponent.prototype.changeStyle = function (navChange) {
        this.navChange = navChange;
    };
    PageMainComponent.prototype.navToggleFlag = function (navToggleFlag) {
        this.navToggle = navToggleFlag;
    };
    PageMainComponent.prototype.ngOnInit = function () {
        // this.route.firstChild.params.subscribe(params => {
        //     this.id = params['id'] || params['params'].split('%%')[0];
        //     this.route.params.subscribe(params1 => {
        //         this.userid = params1['id'];
        //     })
        // })
        // this.minHeight = screen.height - 190 + 'px'
    };
    PageMainComponent.prototype.ngAfterViewInit = function () {
    };
    return PageMainComponent;
}());
PageMainComponent = __decorate([
    core_1.Component({
        templateUrl: './../view/page-main.component.html',
        styles: ["\n        .navTogg{\n            margin-left:-170px\n        }\n    "]
    }),
    __metadata("design:paramtypes", [router_1.ActivatedRoute])
], PageMainComponent);
exports.PageMainComponent = PageMainComponent;
//# sourceMappingURL=page-main.component.js.map