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
var Observable_1 = require("rxjs/Observable");
var cmdb_service_service_1 = require("../../../core/service/cmdb-service.service");
var router_1 = require("@angular/router");
var CmdbModuleNavComponent = (function () {
    function CmdbModuleNavComponent(router, sanitizer, route, CmdbService) {
        this.router = router;
        this.sanitizer = sanitizer;
        this.route = route;
        this.CmdbService = CmdbService;
        //hover显示垃圾桶flag
        this.hoverID = '';
        this.hoverModel = '';
        //选中第一层分组id
        this.selectParID = '';
        //选中第二层分组id
        this.selectCateID = '';
        //选中第三层id
        this.selectModelID = '';
        //收缩nav flag 第一层1 第二层2 1展开 0关闭
        this.ulShowF1 = 0;
        this.ulShowF2 = 0;
        //分组名称
        this.categoryInfo = {};
        //选中分层id
        this.ParentCategoryID = '';
        //新建分层
        this.newCatBtn1 = true;
        this.showNewCat1 = false;
        this.ParentCategoryName = '';
        //新建分组
        this.newCatBtn2 = true;
        this.showNewCat2 = false;
        //新建修改模块信息
        this.modelInfo = {};
        this.modelTitle = '';
        //模型列表关键字
        this.keyword = '';
        //切换导航打开或关闭
        this.navShowFlag = false;
        //输入字段提醒
        this.flag1 = false;
        this.flag2 = false;
        //新建模型图标名字
        this.iconName = '未选择图标';
        //icon组ID
        this.iconGroupID = '';
        //组内icon
        this.iconInGroup = [];
        //所有图标
        this.allIcons = {};
        //上一只图标
        this.preIconID = '';
        //鼠标右键选中分组
        this.rightClickID = '';
        //传递tab改变给父
        this.tabChange = new core_1.EventEmitter();
        this.moduleInfoChange = new core_1.EventEmitter();
    }
    CmdbModuleNavComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.pageHeight = (document.documentElement.clientHeight - 105) + 'px';
        // let url = 'module/getModuleLsit.do?keyword='
        // this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        //     if (data["code"] == "000000") {
        //         this.tabs = data["data"]
        //     } else {
        //         console.log('接口不通啦')
        //     }
        // });
        this.searchModel();
        this.ulShowF1 = 0;
        this.ulShowF2 = 0;
        this.selectParID = '';
        this.selectCateID = '';
        this.selectModelID = '';
        this.tabInfos = '';
        this.tabChange.emit(this.tabInfos);
        toastr.options = {
            "closeButton": true,
            "debug": true,
            "positionClass": "toast-bottom-right",
            "onclick": null,
            "showDuration": "1000",
            "hideDuration": "1000",
            "timeOut": "5000",
            "extendedTimeOut": "1000",
            "showEasing": "swing",
            "hideEasing": "linear",
            "showMethod": "fadeIn",
            "hideMethod": "fadeOut"
        };
        window.onload = function () {
            document.oncontextmenu = function () {
                return false;
            };
        };
        this.getCategory();
        // 页面监听
        Observable_1.Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe(function (event) {
            // 这里处理页面变化时的操作
            // console.log('ddd' + document.documentElement.clientHeight );
            _this.pageHeight = (document.documentElement.clientHeight - 105) + 'px';
            console.log(_this.pageHeight);
        });
    };
    CmdbModuleNavComponent.prototype.ngOnChanges = function (change) {
        var _this = this;
        if (change['refreshTree'] && change['refreshTree'].previousValue != change['refreshTree'].currentValue) {
            var selectCateID_1 = this.selectCateID;
            var selectParID_1 = this.selectParID;
            var selectModelID_1 = this.tabInfos;
            var url = 'module/getModuleLsit.do?keyword=' + this.keyword;
            this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data["code"] == "000000") {
                    _this.tabs = data["data"];
                    // if (this.keyword != '') {
                    _this.selectModelID = selectModelID_1;
                    _this.ulShowF1 = 1;
                    _this.ulShowF2 = 1;
                    _this.selectCateID = selectCateID_1;
                    _this.selectParID = selectParID_1;
                    _this.tabInfos = selectModelID_1;
                    return;
                }
            });
        }
        else {
            var tempCategorys = null, modules = null;
            for (var i in this.tabs) {
                tempCategorys = this.tabs[i]['Children'];
                for (var j in tempCategorys) {
                    var modules_1 = tempCategorys[j]['Children'];
                    for (var k in modules_1) {
                        if (modules_1[k]['moduleID'] == this.tabInfos) {
                            this.selectParID = this.tabs[i]['ParentCategoryID'];
                            this.selectCateID = tempCategorys[j]['CategoryID'];
                            this.selectModelID = this.tabInfos;
                            this.ulShowF1 = 1;
                            this.ulShowF2 = 1;
                        }
                    }
                }
            }
        }
    };
    //查询模型组列表/根据关键字搜索
    CmdbModuleNavComponent.prototype.searchModel = function (keyword) {
        var _this = this;
        (keyword == '' || keyword == undefined) ? this.keyword = '' : this.keyword = keyword;
        var url = 'module/getModuleLsit.do?keyword=' + this.keyword;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.tabs = data["data"];
                // if (this.keyword != '') {
                for (var _i = 0, _a = _this.tabs; _i < _a.length; _i++) {
                    var group = _a[_i];
                    if (group['Children'] != []) {
                        //获取第一个组下的第一个模型id 第一组下没就找第二组
                        for (var _b = 0, _c = group['Children']; _b < _c.length; _b++) {
                            var modgroup = _c[_b];
                            if (modgroup['Children'] != []) {
                                _this.tabInfos = '';
                                _this.tabInfos = modgroup['Children'][0]['moduleID'];
                                _this.selectModelID = _this.tabInfos;
                                _this.ulShowF1 = 1;
                                _this.ulShowF2 = 1;
                                _this.selectCateID = modgroup.CategoryID;
                                _this.selectParID = group.ParentCategoryID;
                                _this.tabChange.emit(_this.tabInfos);
                                return;
                            }
                        }
                    }
                }
            }
            else {
            }
        });
    };
    //第一层par收缩手撸方法 改变选中样式
    CmdbModuleNavComponent.prototype.togglePar = function (index) {
        if (index == this.selectParID && this.ulShowF1 == 1) {
            this.ulShowF1 = 0;
        }
        else {
            this.selectParID = index;
            this.ulShowF1 = 1;
        }
    };
    //第二层tab收缩手撸方法 改变选中样式
    CmdbModuleNavComponent.prototype.toggleTab = function (id2, id1) {
        this.selectParID = id1;
        if (this.selectCateID == id2 && this.ulShowF2 == 1) {
            this.ulShowF2 = 0;
        }
        else {
            this.selectCateID = id2;
            this.ulShowF2 = 1;
        }
        for (var i in this.tabs) {
            if (this.tabs[i].ParentCategoryID == id1) {
                this.selectParID = id1;
                for (var j in this.tabs[i]['Children']) {
                    if (this.tabs[i]['Children'][j]['CategoryID'] == id2) {
                        this.selectCateID = id2;
                    }
                }
            }
        }
    };
    //第三层tab收缩手撸方法 id发送给父 改变选中样式
    CmdbModuleNavComponent.prototype.tabClick = function (tabInfos, id2) {
        this.tabChange.emit(tabInfos);
        this.selectCateID = id2;
        for (var i in this.tabs) {
            if (this.tabs[i].ParentCategoryID == this.selectParID) {
                for (var j in this.tabs[i]['Children']) {
                    if (this.tabs[i]['Children'][j]['CategoryID'] == id2) {
                        for (var k in this.tabs[i]['Children'][j]['Children']) {
                            if (this.tabs[i]['Children'][j]['Children'][k]['moduleID'] == tabInfos) {
                                this.selectModelID = tabInfos;
                            }
                        }
                    }
                }
            }
        }
    };
    //删除模型分组一二层
    CmdbModuleNavComponent.prototype.deleteModule = function (ind, id) {
        var curThis = this;
        var name = '';
        ind == 1 ? name = '分层' : name = '分组';
        swal({
            title: '确定删除此' + name + '吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        }, function (isConfirm) {
            if (isConfirm) {
                var url = 'module/deleteModuleCategory.do?categoryID=' + id;
                curThis.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                    if (data["code"] == "000000") {
                        swal("删除成功", "", "success");
                        curThis.searchModel();
                    }
                    else {
                        swal("删除失败", data.message, "error");
                    }
                });
            }
            else {
                return;
            }
        });
    };
    //获取模型分组列表
    CmdbModuleNavComponent.prototype.getCategory = function () {
        // let url = 'module/getModuleCategoryLsit.do?'
        // this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        //     if (data["code"] == "000000") {
        //         this.categorys = data["data"];
        //     } else {
        //         console.log('接口不通啦')
        //     }
        var _this = this;
        // });
        var url = 'module/getCategoryTree.do';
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
        this.flag1 = false;
        this.flag2 = false;
        if (ind == 1) {
            //新建
            this.modelTitle = '新建';
            this.iconSelID = '';
            this.iconGrID = '0';
            this.iconGroupID = '0';
            this.iconName = '无';
            this.ParentCategoryID = '';
            this.getCategory();
            this.getIconGroup();
            this.modelInfo = {
                "imageID": '',
                "isUsable": false,
                "createTime": new Date().valueOf(),
                "isSystemDefined": false,
                "moduleNum": '',
                "moduleName": '',
                "createUser": "admin",
                "categoryID": '',
                "parentID": 0
            };
        }
        else if (ind == 2) {
            //编辑
            this.modelTitle = '编辑';
            this.iconSelID = tab.imageID;
            this.iconName = tab.imageName;
            this.iconGrID = tab.imageGroupID;
            this.iconGroupID = tab.imageGroupID;
            this.getCategory();
            this.getIconGroup();
            var index = tab.moduleName.lastIndexOf('(');
            this.modelInfo = {
                "imageID": tab.imageID,
                "isUsable": tab.isUsable,
                "isSystemDefined": tab.isSystemDefined,
                "moduleNum": tab.moduleNum,
                "moduleName": tab.moduleName.slice(0, index),
                "moduleID": tab.moduleID,
                "categoryID": tab.categoryID,
                "parentID": tab.parentID
            };
            for (var _i = 0, _a = this.categorys; _i < _a.length; _i++) {
                var category = _a[_i];
                for (var _b = 0, _c = category['Children']; _b < _c.length; _b++) {
                    var cat = _c[_b];
                    if (cat['CategoryID'] == tab.categoryID) {
                        this.ParentCategoryID = cat['ParentCategoryID'];
                        return;
                    }
                }
            }
        }
    };
    //模型编码生成方法
    CmdbModuleNavComponent.prototype.modNum = function () {
        var _this = this;
        console.log(this.modelInfo);
        var url = '';
        var param = '';
        if (this.modelInfo['moduleName'] == '') {
            return;
        }
        if (!this.modelInfo.hasOwnProperty('moduleID')) {
            //新建
            url = 'module/getModuleNum.do?';
            param = 'moduleName=' + this.modelInfo['moduleName'];
        }
        else {
            url = 'module/getModuleNum.do?';
            param = 'moduleName=' + this.modelInfo['moduleName'] + '&moduleID=' + this.modelInfo['moduleID'];
        }
        this.CmdbService.postDataByFullUrl(url, param).subscribe(function (data) {
            if (data.code == '000000') {
                _this.modelInfo['moduleNum'] = data.data;
            }
            else {
                swal("获取模型编码失败", data['message'], "error");
            }
        });
    };
    //验证用户输入
    // checkmodule() {
    //  (keyup) = 'checkmodule()'
    //     console.log(this.modelInfo['moduleName'])
    //     console.log(this.modelInfo['moduleName'].toString().length)
    //     if(this.modelInfo['moduleName'].toString().length){}
    // }
    //保存新建或编辑的model
    CmdbModuleNavComponent.prototype.saveModel = function () {
        var _this = this;
        //字母数字汉字下划线^[a-zA-Z0-9_\u4e00-\u9fa5]+$
        //字母数字下划线/^\w+$/
        this.modelInfo['imageID'] = this.iconSelID;
        if (this.modelInfo['moduleName'] == '' || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.modelInfo['moduleName']))) {
            toastr["warning"]("请输入正确的模型名称", "新建模型");
            document.getElementsByName("moduleName")[0].focus();
            return false;
        }
        else if (this.ParentCategoryID == '' || this.ParentCategoryID == undefined) {
            toastr["warning"]("请选择模型分层", "新建模型");
            document.getElementsByName("ParentCategoryID")[0].focus();
            return false;
        }
        else if (this.modelInfo['categoryID'] == '' || this.modelInfo['categoryID'] == undefined) {
            toastr["warning"]("请选择模型分组", "新建模型");
            document.getElementsByName("categoryName")[0].focus();
            return false;
        }
        else if (this.modelInfo['imageID'] == '') {
            toastr["warning"]("请选择模型图标", "新建模型");
            document.getElementsByName('iconGroupName')[0].focus();
            return false;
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
                        swal("保存模型成功", "", "success");
                        _this.modelInfo = {};
                        _this.iconSelID = '';
                        _this.iconGrID = '0';
                        _this.iconGroupID = '0';
                        _this.iconName = '无';
                        _this.ParentCategoryID = '';
                        var url1 = 'module/getModuleLsit.do?keyword=' + '';
                        _this.CmdbService.getDataByFullUrl(url1).subscribe(function (data) {
                            if (data["code"] == "000000") {
                                _this.tabs = data["data"];
                            }
                        });
                        _this.selectParID = data.data['parentCategoryID'];
                        _this.selectCateID = data.data['categoryID'];
                        _this.selectModelID = data.data['moduleID'];
                        _this.tabInfos = data.data['moduleID'];
                        _this.ulShowF1 = 1;
                        _this.ulShowF2 = 1;
                        _this.tabChange.emit(_this.tabInfos);
                        _this.moduleInfoChange.emit(true);
                        
                    }
                    else {
                        swal("保存失败", data['message'], "error");
                    }
                });
            }
            else {
                //新建
                var url = 'module/createModule.do?';
                var params = 'module=' + JSON.stringify(this.modelInfo);
                this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                    if (data["code"] == "000000") {
                        $('#newOrEditModal').modal('hide');
                        swal("保存模型成功", "", "success");
                        _this.modelInfo = {};
                        _this.iconSelID = '';
                        _this.iconGrID = '0';
                        _this.iconGroupID = '0';
                        _this.iconName = '无';
                        _this.ParentCategoryID = '';
                        var url1 = 'module/getModuleLsit.do?keyword=' + '';
                        _this.CmdbService.getDataByFullUrl(url1).subscribe(function (data) {
                            if (data["code"] == "000000") {
                                _this.tabs = data["data"];
                            }
                        });
                        _this.selectParID = data.data['parentCategoryID'];
                        _this.selectCateID = data.data['categoryID'];
                        _this.selectModelID = data.data['moduleID'];
                        _this.tabInfos = data.data['moduleID'];
                        _this.ulShowF1 = 1;
                        _this.ulShowF2 = 1;
                        _this.tabChange.emit(_this.tabInfos);
                        _this.moduleInfoChange.emit(true);
                        this.showNewCat1 = false
        
                        
                    }
                    else {
                        swal("保存失败", data['message'], "error");
                    }
                });
                window.location.reload();
            }
        }
    };
    //取消新建编辑模型
    CmdbModuleNavComponent.prototype.cancelModel = function () {
        this.modelInfo = {};
        this.showNewCat1 = false;
        this.newCatBtn1 = true;
        this.showNewCat2 = false;
        this.newCatBtn2 = true;
    };
    //显示新增分层input 1分层 2分组
    CmdbModuleNavComponent.prototype.showNewCategory = function (ind) {
        if (ind == 1) {
            this.ParentCategoryName = '';
            this.showNewCat1 = true;
            this.newCatBtn1 = false;
        }
        else {
            this.categoryInfo = {
                "categoryName": '',
                "ParentCategoryID": this.ParentCategoryID
            };
            this.showNewCat2 = true;
            this.newCatBtn2 = false;
        }
    };
    //取消新建 1 分层 2 分组
    CmdbModuleNavComponent.prototype.cancelNewCategory = function (ind) {
        if (ind == 1) {
            this.ParentCategoryName = '';
            this.showNewCat1 = false;
            this.newCatBtn1 = true;
            $('#newCatModal1').modal('hide');
        }
        else {
            this.categoryInfo = {};
            this.showNewCat2 = false;
            this.newCatBtn2 = true;
            $('#newCatModal2').modal('hide');
        }
    };
    //新增分组 1 外层 2 第二层
    CmdbModuleNavComponent.prototype.newCategory = function (ind) {
        var _this = this;
        var obj = {};
        if (ind == 1) {
            obj = {
                "categoryName": this.ParentCategoryName
            };
            if (obj['categoryName'] == '' || obj['categoryName'] == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(obj['categoryName']))) {
                toastr["warning"]("请输入正确层名", "模型分层");
            }
            else {
                var url = 'module/addModuleCategory.do?';
                var params = 'category=' + JSON.stringify(obj);
                this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                    if (data["code"] == "000000") {
                        swal("新建成功", "模型分层", "success");
                        _this.categoryInfo = {};
                        _this.showNewCat1 = false;
                        _this.newCatBtn1 = true;
                        _this.getCategory();
                        _this.searchModel();
                    }
                    else {
                        swal("新建失败", data['message'], "error");
                    }
                });
            }
        }
        else {
            obj['categoryName'] = this.categoryInfo['categoryName'];
            obj['parentCategoryID'] = this.ParentCategoryID;
            if (obj['categoryName'] == '' || obj['categoryName'] == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(obj['categoryName']))) {
                toastr["warning"]("请输入正确组名", "模型分组");
            }
            else {
                var url = 'module/addModuleCategory.do?';
                var params = 'category=' + JSON.stringify(obj);
                this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                    if (data["code"] == "000000") {
                        swal("新建成功", "模型分组", "success");
                        _this.categoryInfo = {};
                        _this.showNewCat2 = false;
                        _this.newCatBtn2 = true;
                        _this.getCategory();
                        _this.searchModel();
                    }
                    else {
                        swal("新建失败", data['message'], "error");
                    }
                });
            }
        }
    };
    //删除model
    CmdbModuleNavComponent.prototype.delModel = function (params) {
        var curThis = this;
        swal({
            title: '确定删除此模型吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        }, function (isConfirm) {
            if (isConfirm) {
                var url = 'module/deleteModule.do?moduleID=' + params;
                curThis.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                    if (data["code"] == "000000") {
                        swal("删除成功", "", "success");
                        curThis.searchModel();
                        curThis.ulShowF1 = 0;
                        curThis.ulShowF2 = 0;
                        curThis.selectParID = '';
                        curThis.selectCateID = '';
                        curThis.selectModelID = '';
                        curThis.tabInfos = '';
                        curThis.tabChange.emit(curThis.tabInfos);
                    }
                    else {
                        swal("删除失败", data.message, "error");
                    }
                });
            }
            else {
                return;
            }
        });
    };
    //获取所有icon组
    CmdbModuleNavComponent.prototype.getIconGroup = function () {
        var _this = this;
        var url = 'moduleImage/getModuleImageGroups.do';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.iconGroupInfo = data['data'];
                // this.iconGroupID = this.iconGroupInfo[0]['imageGroupID']
                _this.getIcons();
            }
        });
    };
    //获取所有icon
    CmdbModuleNavComponent.prototype.getIcons = function () {
        var _this = this;
        this.iconInGroup = [];
        if (this.iconGroupID != undefined) {
            var url = 'moduleImage/getModuleImageList.do?imageGroupID=' + this.iconGroupID;
            this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data['code'] == '000000') {
                    _this.iconInGroup = data['data'][0]['Children'];
                }
            });
        }
        else {
            return;
        }
    };
    //选择图标
    CmdbModuleNavComponent.prototype.chooseIcon = function (id, param) {
        this.iconSelID = id;
        this.iconName = param;
        $("#" + id).addClass('selIcon');
        if (this.preIconID != '') {
            $("#" + this.preIconID).removeClass('selIcon');
        }
        this.preIconID = id;
        console.log(this.iconSelID);
    };
    //hover tab2 1 垃圾桶
    CmdbModuleNavComponent.prototype.hoverTab12 = function (ind, tab) {
        if (ind == 1) {
            this.hoverID = tab.ParentCategoryID;
        }
        else if (ind == 2) {
            this.hoverID = tab.CategoryID;
        }
    };
    //hover tab3 垃圾桶
    CmdbModuleNavComponent.prototype.hoverTab3 = function (tab3) {
        this.hoverModel = tab3.moduleID;
    };
    CmdbModuleNavComponent.prototype.mouseoutf = function () {
        console.log('aaaaa');
        this.hoverModel = '';
        this.hoverID = '';
    };
    return CmdbModuleNavComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbModuleNavComponent.prototype, "tabInfos", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Number)
], CmdbModuleNavComponent.prototype, "refreshTree", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], CmdbModuleNavComponent.prototype, "tabChange", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], CmdbModuleNavComponent.prototype, "moduleInfoChange", void 0);
CmdbModuleNavComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-module-nav',
        templateUrl: './../view/cmdb-module-nav.component.html',
        styleUrls: ['./style.css']
    }),
    __metadata("design:paramtypes", [router_1.Router, platform_browser_1.DomSanitizer, router_1.ActivatedRoute, cmdb_service_service_1.CmdbService])
], CmdbModuleNavComponent);
exports.CmdbModuleNavComponent = CmdbModuleNavComponent;
//# sourceMappingURL=cmdb-module-nav.component.js.map