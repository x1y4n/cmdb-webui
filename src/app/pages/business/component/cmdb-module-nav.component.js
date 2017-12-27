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
var platform_browser_1 = require("@angular/platform-browser");
var cmdb_service_service_1 = require("../../../core/service/cmdb-service.service");
var router_1 = require("@angular/router");
var CmdbModuleNavComponent = (function () {
    function CmdbModuleNavComponent(router, sanitizer, route, CmdbService) {
        this.router = router;
        this.sanitizer = sanitizer;
        this.route = route;
        this.CmdbService = CmdbService;
        //新建分组
        this.showNewCat = false;
        //新建分组btn
        this.newCatBtn = true;
        //新建修改模块信息
        this.modelInfo = {};
        this.modelTitle = '';
        //模型列表关键字
        this.keyword = '';
        //切换导航打开或关闭
        this.navShowFlag = false;
        //传递tab改变给父
        this.tabChange = new core_1.EventEmitter();
    }
    CmdbModuleNavComponent.prototype.ngOnInit = function () {
        var _this = this;
        var url = 'module/getModuleLsit.do?keyword=';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.tabs = data["data"];
            }
            else {
                console.log('接口不通啦');
            }
        });
        console.log('在这里');
        this.getCategory();
    };
    //切换tab发送给父
    CmdbModuleNavComponent.prototype.tabClick = function (tabInfo, index) {
        this.tabChange.emit(tabInfo);
        console.log('nav' + tabInfo);
    };
    //获取模型组列表/根据关键字搜索
    CmdbModuleNavComponent.prototype.searchModel = function (keyword) {
        var _this = this;
        (keyword == '' || keyword == undefined) ? this.keyword = '' : this.keyword = keyword;
        var url = 'module/getModuleLsit.do?keyword=' + this.keyword;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.tabs = data["data"];
                // this.moduleID = this.tabs[1]['Children'][0]['moduleID']
                // this.tabChange.emit(this.moduleID)
                // console.log('moduleID' + this.moduleID)
                _this.keyword = '';
            }
            else {
                console.log('接口不通啦');
            }
        });
    };
    //tab收缩手撸方法
    CmdbModuleNavComponent.prototype.toggleTab = function (index) {
        // $(`#${index}`).next("div.menu_body").slideToggle(300).siblings("div.menu_body").slideUp("slow");
        // if (!this.navShowFlag) {
        //     $(`#${index}>ul`).css('display', 'block')
        //     this.navShowFlag = true
        // } else {
        //     $(`#${index}>ul`).css('display', 'none')
        //     this.navShowFlag = false
        // }
        $("#" + index + ">ul").slideToggle();
    };
    //获取模型分组列表
    CmdbModuleNavComponent.prototype.getCategory = function () {
        var _this = this;
        var url = 'module/getModuleCategoryLsit.do?';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.categorys = data["data"];
            }
            else {
                console.log('接口不通啦');
            }
        });
    };
    //新建或者编辑model
    CmdbModuleNavComponent.prototype.newOrEditModal = function (ind, tab) {
        this.showNewCat = false;
        if (ind == 1) {
            //新建
            this.modelTitle = '新建';
            this.getCategory();
            this.modelInfo = {
                "imageID": 0,
                "isUsable": false,
                "createTime": new Date().valueOf(),
                "isSystemDefined": false,
                "moduleNum": '',
                "moduleName": '',
                "createUser": "admin",
                "categoryID": this.categorys[0].categoryID,
                "parentID": 0
            };
        }
        else if (ind == 2) {
            //编辑
            this.modelTitle = '编辑';
            this.getCategory();
            this.modelInfo = {
                "imageID": tab.imageID,
                "isUsable": tab.isUsable,
                "isSystemDefined": tab.isSystemDefined,
                "moduleNum": tab.moduleNum,
                "moduleName": tab.moduleName,
                "moduleID": tab.moduleID,
                "categoryID": tab.categoryID,
                "parentID": tab.parentID
            };
        }
    };
    //保存新建或编辑的model
    CmdbModuleNavComponent.prototype.saveModel = function () {
        var _this = this;
        //字母数字汉字下划线^[a-zA-Z0-9_\u4e00-\u9fa5]+$
        //字母数字下划线/^\w+$/
        if (this.modelInfo['moduleName'] == '' || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.modelInfo['moduleName']))) {
            alert('请输入正确的模型名称');
        }
        else if (this.modelInfo['moduleNum'] == '' || !(/^\w+$/.test(this.modelInfo['moduleNum']))) {
            alert('请输入正确的模型编号');
        }
        else {
            //有moduleID是编辑 反之是新建
            if (this.modelInfo.hasOwnProperty('moduleID')) {
                //编辑
                var url = ' module/updateModule.do?';
                var params = 'module=' + JSON.stringify(this.modelInfo);
                this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                    if (data["code"] == "000000") {
                        $('#newOrEditModal').modal('hide');
                        alert('保存模型成功');
                        _this.modelInfo = {};
                        _this.searchModel('');
                    }
                    else {
                        alert('保存模型失败');
                        _this.modelInfo = {};
                    }
                });
                this.modelInfo = {};
            }
            else {
                //新建
                if (this.modelInfo['categoryID'] == '' || this.modelInfo['categoryID'] == undefined) {
                    alert('请选择模型分组');
                }
                else {
                    console.log(this.modelInfo);
                    var url = 'module/createModule.do?';
                    var params = 'module=' + JSON.stringify(this.modelInfo);
                    this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                        alert('保存模型成功');
                        if (data["code"] == "000000") {
                            $('#newOrEditModal').modal('hide');
                            _this.modelInfo = {};
                            _this.searchModel('');
                        }
                        else {
                            console.log('接口不通啦');
                            _this.modelInfo = {};
                        }
                    });
                    this.modelInfo = {};
                }
            }
        }
    };
    //显示新增分组input
    CmdbModuleNavComponent.prototype.showNewCategory = function () {
        this.showNewCat = true;
        this.newCatBtn = false;
    };
    //取消新建分组
    CmdbModuleNavComponent.prototype.cancelNewCategory = function () {
        this.showNewCat = false;
        this.newCatBtn = true;
    };
    //新增分组
    CmdbModuleNavComponent.prototype.newCategory = function () {
        var _this = this;
        var obj = {
            "categoryName": this.categoryName
        };
        if (obj['categoryName'] == '' || obj['categoryName'] == undefined) {
            alert('组名不可为空');
        }
        else {
            var url = 'module/addModuleCategory.do?';
            var params = 'category=' + JSON.stringify(obj);
            this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                if (data["code"] == "000000") {
                    alert('新建分组成功');
                    _this.getCategory();
                    _this.showNewCat = false;
                    _this.newCatBtn = true;
                }
                else {
                    console.log('接口不通啦');
                }
            });
        }
    };
    //删除model
    CmdbModuleNavComponent.prototype.delModel = function (params) {
        var _this = this;
        console.log(params);
        if (confirm('确定删除此模型吗？')) {
            var url = 'module/deleteModule.do?moduleID=' + params;
            this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data["code"] == "000000") {
                    alert('删除成功');
                    _this.searchModel('');
                }
                else {
                    console.log('接口不通啦');
                }
            });
        }
    };
    //选择图标
    CmdbModuleNavComponent.prototype.chooseIcon = function () {
    };
    return CmdbModuleNavComponent;
}());
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], CmdbModuleNavComponent.prototype, "tabChange", void 0);
CmdbModuleNavComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-module-nav',
        templateUrl: './../view/cmdb-module-nav.component.html',
        styles: ["\n    \n    "]
    }),
    __metadata("design:paramtypes", [router_1.Router, platform_browser_1.DomSanitizer, router_1.ActivatedRoute, cmdb_service_service_1.CmdbService])
], CmdbModuleNavComponent);
exports.CmdbModuleNavComponent = CmdbModuleNavComponent;
//# sourceMappingURL=cmdb-module-nav.component.js.map