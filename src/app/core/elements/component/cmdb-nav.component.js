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
var cmdb_service_service_1 = require("../../service/cmdb-service.service");
var Observable_1 = require("rxjs/Observable");
var CmdbNavComponent = (function () {
    //下部ul样式
    // ulBottom: boolean = true
    function CmdbNavComponent(router, CmdbService, route, renderer) {
        this.router = router;
        this.CmdbService = CmdbService;
        this.route = route;
        this.renderer = renderer;
        //密码
        this.oldpassword = "";
        this.newpassword = "";
        this.new2password = "";
        //nav收缩
        this.navShowOrNot = true;
        //是否超级管理员 1是
        this.isAdmin = 0;
        //nav收缩展开
        this.navTog = new core_1.EventEmitter();
        // 显示文字 滑动收缩美观问题
        this.showSpan = true;
        this.tabs = [];
        this.tabss = [];
        //nav  show or not 
        // nav收缩发给父组件标记
        this.navToggleFlag = new core_1.EventEmitter();
    }
    CmdbNavComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.userName = this.CmdbService.getUserName();
        console.log('this.userNAm' + this.userName);
        this.pageHeight = document.documentElement.clientHeight - 45;
        // 页面监听
        Observable_1.Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe(function (event) {
            // 这里处理页面变化时的操作
            // console.log('ddd' + document.documentElement.clientHeight );
            _this.pageHeight = document.documentElement.clientHeight - 45;
        });
        setTimeout(function () {
            var arrCookie = document.cookie.split("; ");
            for (var i in arrCookie) {
                var arr = arrCookie[i].split('=');
                if (arr[0] == 'isAdmin') {
                    arr[1] == 'true' ? _this.isAdmin = 1 : _this.isAdmin = 0;
                }
            }
            _this.tabs = [{
                    name: '总览',
                    // icon:'fa fa-area-chart',
                    link: 'front-page',
                    show: true
                }, {
                    name: '维护管理',
                    // icon:'fa fa-area-chart',
                    link: 'maintain',
                    show: true
                }, {
                    name: '消费管理',
                    // icon:'fa fa-area-chart',
                    link: 'consume',
                    show: true
                }, {
                    name: '资源认领',
                    // icon:'fa fa-area-chart',
                    link: 'store-main',
                    show: true
                }, {
                    name: '模型管理',
                    // icon:'fa fa-area-chart',
                    link: 'business',
                    show: true
                }
            ];
            _this.tabss = [{
                    name: '自动发现',
                    // icon:'fa fa-tv',
                    link: 'auto-main',
                    show: _this.isAdmin == 1 ? true : false
                }, {
                    name: '关系类型管理',
                    // icon:'fa fa-tv',
                    link: 'rela-main',
                    show: _this.isAdmin == 1 ? true : false
                },
                {
                    name: '图标管理',
                    // icon:'fa fa-tv',
                    link: 'icon-main',
                    show: _this.isAdmin == 1 ? true : false
                },
                {
                    name: '权限管理',
                    // icon:'fa fa-tv',
                    link: 'authority-main',
                    show: _this.isAdmin == 1 ? true : false
                },
                {
                    name: '帮助',
                    // icon:'fa fa-tv',
                    // link: 'help-main'
                    show: true
                }
            ];
        }, 200);
    };
    CmdbNavComponent.prototype.ngAfterViewInit = function () {
    };
    //nav收缩通知echarts resize
    CmdbNavComponent.prototype.navToggle = function (flag) {
        var _this = this;
        //发给logo
        this.navToggleFlag.emit(Math.random());
        this.showSpan = !flag ? false : true;
        var nav1 = document.getElementById("nav1");
        var preUl = document.getElementById("preUl");
        nav1.style.width = flag ? '226px' : '0px';
        preUl.style.width = flag ? '226px' : '0px';
        setTimeout(function () {
            _this.navTog.emit(flag);
            _this.navShowOrNot = flag;
        }, 0);
        setTimeout(function () {
            //延迟发布给页面 发布的是变化后的值
            _this.CmdbService.setSize(Math.random().toString());
        }, 400);
    };
    //帮助
    CmdbNavComponent.prototype.openPage = function (param) {
        if (param == '帮助') {
            window.open('resource/helper/ICMDB-guidebook.pdf');
        }
    };
    return CmdbNavComponent;
}());
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], CmdbNavComponent.prototype, "navTog", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", String)
], CmdbNavComponent.prototype, "url", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbNavComponent.prototype, "id", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], CmdbNavComponent.prototype, "navToggleFlag", void 0);
CmdbNavComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-nav',
        templateUrl: './../view/cmdb-nav.component.html',
        styleUrls: ['./style.css']
    }),
    __metadata("design:paramtypes", [router_1.Router, cmdb_service_service_1.CmdbService, router_1.ActivatedRoute, core_1.Renderer])
], CmdbNavComponent);
exports.CmdbNavComponent = CmdbNavComponent;
//# sourceMappingURL=cmdb-nav.component.js.map