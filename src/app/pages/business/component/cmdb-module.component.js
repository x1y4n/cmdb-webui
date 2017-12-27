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
var http_1 = require("@angular/http");
var router_1 = require("@angular/router");
var cmdb_service_service_1 = require("../../../core/service/cmdb-service.service");
var CmdbModuleComponent = (function () {
    function CmdbModuleComponent(router, CmdbService, route, jsonp) {
        this.router = router;
        this.CmdbService = CmdbService;
        this.route = route;
        this.jsonp = jsonp;
        //初始化页面
        this.isOninit = 1;
        //切换tab页面
        this.show = 1;
        //属性列表为空时将编辑显示新建
        this.onlyNew = 1;
        //关系列表展现方式 1为表格 2为图形
        this.relaTabFlag = 1;
        //模型关系数据
        this.relaData = [];
        //所有模型关系
        this.allRelaData = [];
        //所有模型
        this.allModule = [];
        //创建模型关系
        this.newRelaData = {};
        //模型实例数据
        this.moduleInstance = [];
        //模型实例Name
        this.moduleInstanceName = [];
        //模型实例分页
        this.curPage = 1;
        this.totalPage = 1;
        this.pageLength = 10;
        this.selectPage = 1;
        this.isOninit = 1;
    }
    CmdbModuleComponent.prototype.ngOnInit = function () {
    };
    //nav改变传递moduleID显示相应模型数据
    CmdbModuleComponent.prototype.ngOnChanges = function () {
        console.log('111111' + this.tabInfo);
        if (this.tabInfo && this.tabInfo != undefined) {
            this.isOninit = 2;
            this.showData();
            this.getModuleRale();
            this.getmoduleInstance();
            this.getAllModule();
            this.getAllRela();
        }
    };
    //显示模型属性数据
    CmdbModuleComponent.prototype.showData = function () {
        var _this = this;
        this.moduleInstanceName = [];
        var url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfo;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.data = data['data'];
                if (_this.data.length == 0) {
                    _this.onlyNew = 2;
                }
                else {
                    _this.onlyNew = 1;
                    for (var i in _this.data) {
                        _this.moduleInstanceName.push(_this.data[i].attributesName);
                    }
                    console.log(_this.moduleInstanceName);
                }
            }
            else {
                console.log('接口不通啦');
            }
        });
        // this.data = data['data'];
    };
    //切换tab
    CmdbModuleComponent.prototype.showOrNot = function (state) {
        state == 1 ? this.showData() : state == 2 ? this.getModuleRale() : this.getmoduleInstance();
        this.show = state;
    };
    //退出编辑属性定义
    CmdbModuleComponent.prototype.cancelEdit = function () {
        this.show = 1;
        this.showData();
    };
    //新建属性定义
    CmdbModuleComponent.prototype.addNewAttr = function () {
        var obj = {
            "attributesName": '',
            "attributesType": '',
            "createTime": new Date().valueOf(),
            "createUser": "admin",
            "isCode": false,
            "isRequired": false,
            "islabel": false,
            "issable": true,
            "length": 0,
            "level": this.data.length + 1,
            "moduleID": this.tabInfo
        };
        this.data.push(obj);
    };
    //保存属性
    CmdbModuleComponent.prototype.saveModelAttr = function () {
        var _this = this;
        var checkFlag = false;
        for (var i in this.data) {
            if (this.data[i]['attributesName'] == '' || this.data[i]['attributesName'] == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.data[i]['attributesName']))) {
                alert('请输入正确的属性名');
                return checkFlag = false;
            }
            else if (this.data[i]['attributesType'] == '' || this.data[i]['attributesType'] == undefined) {
                alert('属性类型不可为空');
                return checkFlag = false;
            }
            else {
                checkFlag = true;
            }
        }
        if (checkFlag = true) {
            var url = 'moduleAttributes/modifyAttributes.do?moduleID=' + this.tabInfo;
            var params = '&attributes=' + JSON.stringify(this.data);
            this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                if (data["code"] == "000000") {
                    alert('保存属性成功');
                    _this.showData();
                    _this.show = 1;
                }
                else {
                    alert('保存模型失败');
                }
            });
        }
        else {
            return false;
        }
    };
    //删除行
    CmdbModuleComponent.prototype.removeModelRow = function (sel) {
        for (var i = 0; i < this.data.length; i++) {
            if (this.data[i]['attributesID'] == sel.attributesID) {
                this.data.splice(i, 1);
                this.data.forEach(function (arr, i) {
                    arr['level'] = i + 1;
                });
            }
        }
    };
    //上移row
    CmdbModuleComponent.prototype.upRow = function (sel) {
        for (var i = 0; i < this.data.length; i++) {
            if (this.data[i]['attributesID'] == sel.attributesID) {
                if (i == 0) {
                    break;
                }
                var reRow = this.data.splice(i - 1, 2);
                reRow.reverse();
                reRow[0]['level'] = (reRow[0]['level'] - 1);
                reRow[1]['level'] = (reRow[1]['level'] + 1);
                this.data.splice(i - 1, 0, reRow[0]);
                this.data.splice(i, 0, reRow[1]);
                break;
            }
        }
    };
    //下移row
    CmdbModuleComponent.prototype.downRow = function (sel) {
        for (var i = 0; i < this.data.length; i++) {
            if (this.data[i]['attributesID'] == sel.attributesID) {
                if (i == this.data.length - 1) {
                    break;
                }
                var reRow = this.data.splice(i, 2);
                reRow.reverse();
                reRow[0]['level'] = (reRow[0]['level'] - 1);
                reRow[1]['level'] = (reRow[1]['level'] + 1);
                this.data.splice(i, 0, reRow[0]);
                this.data.splice(i + 1, 0, reRow[1]);
                break;
            }
        }
    };
    //获取模型关系
    CmdbModuleComponent.prototype.getModuleRale = function () {
        var _this = this;
        var url = 'ralationship/getModuleRalationshipList.do?selectedModuleID=' + this.tabInfo;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.relaData = data['data'];
            }
            else {
            }
        });
    };
    //获取所有模型关系类型
    CmdbModuleComponent.prototype.getAllRela = function () {
        var _this = this;
        var url = 'ralationship/getRalationshipTypeList.do';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.allRelaData = data['data'];
            }
            else {
            }
        });
    };
    //获取所有模型
    CmdbModuleComponent.prototype.getAllModule = function () {
        var _this = this;
        var url = 'module/getModules.do';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.allModule = data['data'];
            }
            else {
            }
        });
    };
    //新建模型建关系
    CmdbModuleComponent.prototype.newRela = function () {
        if (this.allRelaData.length > 0 && this.allModule.length > 0 && this.tabInfo != undefined) {
            this.newRelaData = {
                "ralationshipTypeID": this.allRelaData[0]['ralationshipTypeID'],
                "selectedModuleID": this.tabInfo,
                "ralationshipModuleID": this.allModule[0]['moduleID'],
                "ralationshipLevel": 0,
                "limitCodition": 0,
                "isSystemDefined": false
            };
        }
        else {
            console.log('初始化不完全');
            return false;
        }
    };
    //保存新建模型间关系
    CmdbModuleComponent.prototype.saveRela = function () {
        var _this = this;
        console.log(this.newRelaData);
        var url = 'ralationship/addModuleRalaitionship.do';
        var params = 'addJson=' + JSON.stringify(this.newRelaData);
        this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
            if (data['code'] == '000000') {
                $('#newRelaModal').modal('hide');
                alert('新建模型关系成功');
                _this.getModuleRale();
            }
            else {
                alert(data["massage"]);
            }
        });
    };
    //删除模型间关系
    CmdbModuleComponent.prototype.deleteMouRela = function (id) {
        var _this = this;
        if (confirm('确定要删除该关系吗？')) {
            var url = 'ralationship/deleteModuleRalaitionship.do?ralationshipID=' + id;
            this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data["code"] == "000000") {
                    _this.getModuleRale();
                    alert('删除成功');
                }
                else {
                    alert(data["massage"]);
                }
            });
        }
        else {
            return false;
        }
    };
    //切换模型关系展示方式
    CmdbModuleComponent.prototype.relaTab = function (ind) {
        //ind为1是表格展示
        ind == 1 ? this.relaTabFlag = 1 : this.relaTabFlag = 2;
    };
    //模型实例页分页
    CmdbModuleComponent.prototype.pageChange = function (selectPage) {
        // alert(selectPage);
        this.selectPage = Number(selectPage);
        this.getmoduleInstance();
    };
    //获取模型实例数据表
    CmdbModuleComponent.prototype.getmoduleInstance = function () {
        var _this = this;
        //清空数组
        this.moduleInstance = [];
        var url = 'instance/queryInstance.do?moduleID=' + this.tabInfo + '&pageSize=10&pageNum=' + this.selectPage;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.moduleInstance = data['data']['resultSet'];
                _this.totalPage = data['data'].pageCount;
                _this.curPage = data['data'].curPage;
                console.log('dddd' + _this.moduleInstanceName);
            }
        });
    };
    //保存新建模型实例
    CmdbModuleComponent.prototype.saveInstance = function () {
        var url = 'instance/addInstance.do?';
        var params = 'instance=';
    };
    //导出 1属性 2实例
    CmdbModuleComponent.prototype.upLoad = function (ind) {
    };
    //导入 1属性 2实例
    CmdbModuleComponent.prototype.downLoad = function (ind) {
    };
    //下载模板 1属性 2实例
    CmdbModuleComponent.prototype.downLoadSimple = function (ind) {
    };
    return CmdbModuleComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbModuleComponent.prototype, "tabInfo", void 0);
CmdbModuleComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-module',
        templateUrl: '../view/cmdb-module.component.html'
    }),
    __metadata("design:paramtypes", [router_1.Router, cmdb_service_service_1.CmdbService, router_1.ActivatedRoute, http_1.Jsonp])
], CmdbModuleComponent);
exports.CmdbModuleComponent = CmdbModuleComponent;
//# sourceMappingURL=cmdb-module.component.js.map