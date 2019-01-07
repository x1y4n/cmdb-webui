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
var Observable_1 = require("rxjs/Observable");
var ng2_file_upload_1 = require("ng2-file-upload");
var router_1 = require("@angular/router");
var cmdb_service_service_1 = require("../../../core/service/cmdb-service.service");
require("rxjs/Observable");
var CmdbModuleComponent = (function () {
    function CmdbModuleComponent(router, CmdbService, route) {
        this.router = router;
        this.CmdbService = CmdbService;
        this.route = route;
        this.event = new core_1.EventEmitter();
        // @ViewChild('dynSel', { read: ViewContainerRef })
        // protected dynSel: ViewContainerRef;
        this.uploader = new ng2_file_upload_1.FileUploader({
            url: "moduleAttributes/importAttribute.do",
            method: "POST",
            allowedFileType: ['xls'],
            allowedMimeType: ['xls/xlsx'],
            removeAfterUpload: true,
            isHTML5: false,
            autoUpload: false
        });
        //初始化页面
        this.isOninit = 1;
        //切换tab页面
        this.show = 1;
        this.isClickNode = false;
        //模型数据
        this.data = [{
                "attributesGroupID": 0,
                "attributesGroupName": '',
                "attributesID": 0,
                "attributesName": '',
                "attributesType": '',
                "createTime": 0,
                "createUser": '',
                "instanceColumnName": '',
                "isCode": false,
                "isRequired": false,
                "islabel": false,
                "issable": true,
                "length": '',
                "level": '',
                "moduleID": ''
            }];
        //全部模型数据包括不可用
        this.datas = [{
                "attributesGroupID": 0,
                "attributesGroupName": '',
                "attributesID": 0,
                "attributesName": '',
                "attributesType": '',
                "createTime": 0,
                "createUser": '',
                "instanceColumnName": '',
                "isCode": false,
                "isRequired": false,
                "islabel": false,
                "issable": true,
                "length": '',
                "level": '',
                "moduleID": ''
            }];
        //属性列表为空时将编辑显示新建
        this.onlyNew = 1;
        //模型属性分组
        this.attrGroup = [];
        //关系列表展现方式 1为表格 2为图形
        this.relaTabFlag = 1;
        //模型关系数据
        this.relaData = [];
        //所有模型关系
        this.allRelaData = [];
        //所有模型
        this.allModule = [];
        //选中编辑的row
        this.relaSelRow = '';
        //编辑关系类型和分组
        this.editRelaFlag = false;
        //修改后的关系类型 和 关系分组 id
        this.ralationshipTypeID = '';
        this.ralationshipGroupID = '';
        //显示文件选择 1属性 2CI
        this.upFile1 = false;
        this.upFile2 = false;
        //创建模型关系
        this.newRelaData = {};
        //模型CI数据
        this.moduleInst = [];
        this.moduleInstance = { "pageCount": 1, "currPage": 1, "rowCount": 0, "resultSet": [] };
        //模型CIName
        this.moduleInstanceName = [];
        //这些没用
        //新建模型CI
        //newModuleIns: object = {}
        //新建模型CI关系
        //newModuleInsRela: object = {}
        //新建模型CItab页
        this.newModInsFlag = 1;
        //CI编辑模型
        this.editModuleIns = {};
        //验证CI输入
        this.validInsFlag = '';
        //模型CI分页
        this.curPage = 1;
        this.totalPage = 1;
        this.pageLength = 10;
        this.selectPage = 1;
        this.totalNumber = 1;
        //关联模型CI
        this.relaIns = [];
        //保存新建编辑CI
        this.saveInsArr = {};
        //编辑属性CI关系
        this.editAttrInsRela = [];
        //拼接数据传给子
        this.seled = [];
        //保存属性分组对应role
        this.saveRole = {};
        //获取role
        this.allRole = [];
        //获取已关联的role
        this.selRole = {};
        //新增属性分组showornot
        this.newAttrGroup = false;
        //编辑属性分组showornot
        this.editAttrG = false;
        //编辑属性组名
        this.editAGName = {};
        //选中属性组
        this.selGp = '';
        //所有关系分组
        this.allRelaGroup = [];
        //选择所选关系分组
        this.selRelaGroup = '';
        //新增关系分组showornot
        this.newRelaGroup = false;
        //编辑关系分组showornot
        this.editRelaG = false;
        //编辑关系组名
        this.editRGName = {};
        //选中关系组
        this.selRelaGp = '';
        //获取关系role
        this.allRelaRole = [];
        //获取已关联的role
        this.selRelaRole = {};
        //类型名称
        this.typeName = '';
        //选择为下拉菜单时浮动框
        this.showOption = false;
        //下拉菜单写数据
        this.optionData = {};
        this.optionEdit = [];
        //所有下拉菜单数据数组 最终数据
        this.allOptionData = {};
        //属性名字 optionData的key
        this.optionName = '';
        //属性名称修改前的值
        this.attrPreName = '';
        //选择为引用时浮动框
        this.showReference = false;
        //获取所有模型信息
        this.allModuleInfo = {};
        //用户选择module
        this.attrModuleSel = {};
        //引用最终数据
        this.refData = [];
        //当为引用 下拉菜单时 行数
        this.rowInd = null;
        this.doFlag = Math.random();
        //CI下拉菜单最终数据
        this.selOptions = {};
        //CI引用数据
        this.insRefData = {};
        //CI引用的最终数据
        this.selRef = {};
        //选中的row跳转CI详情
        this.nextAttrData = [];
        this.selModuleID = '';
        this.selRowID = '';
        this.selRowName = '';
        this.attrData = [];
        this.InsRela = [];
        this.insAttrData = [];
        this.insOrder = []; //记顺序
        this.ind = 0;
        this.selTableInfo = {};
        this.allTh = [];
        //编辑或新建CIflag 新建0 编辑1
        this.insFlag = '';
        this.title = '';
        //是否可以拖动
        this.draggable = true;
        this.options = '';
        //所有模型信息只用在引用
        this.allModuleDatas = [];
        //当前模型所有信息
        this.allInfo = [];
        //是否为超级管理员身份
        this.isSuperAdmin = 'false';
        //CI表前面的复选框 后期加的需求 在不改动原先稳定的情况下另想方式解决
        this.instanceCheckbox = [];
        //全选复选框
        this.allInsCheck = false;
        //查询CI关键字
        this.insKeyword = '';
        //新增属性锚点id
        this.indID = '';
        //CI改变 左边要刷树
        this.instanceChange = new core_1.EventEmitter();
        this.isOninit = 1;
    }
    CmdbModuleComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.isSuperAdmin = this.CmdbService.getIsAdmin();
        this.pageHeight = (document.documentElement.clientHeight - 100) + 'px';
        this.tabHeight = document.documentElement.clientHeight - 160;
        // 页面监听
        Observable_1.Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe(function (event) {
            // 这里处理页面变化时的操作
            _this.pageHeight = (document.documentElement.clientHeight - 100) + 'px';
            _this.tabHeight = document.documentElement.clientHeight - 160;
            console.log(_this.pageHeight);
        });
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
        var url = 'module/getAllModuleList.do?selected=' + '';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                // this.allModuleInfo = data['data']
                _this.allModuleDatas = data.data;
            }
            else {
            }
        });
    };
    //nav改变传递moduleID显示相应模型数据
    CmdbModuleComponent.prototype.ngOnChanges = function () {
        if (this.tabInfos && this.tabInfos != undefined && this.tabInfos != '' || this.isRefresh) {
            this.data = [{
                    "attributesGroupID": 0,
                    "attributesGroupName": '',
                    "attributesID": 0,
                    "attributesName": '',
                    "attributesType": '',
                    "createTime": 0,
                    "createUser": '',
                    "instanceColumnName": '',
                    "isCode": false,
                    "isRequired": false,
                    "islabel": false,
                    "issable": true,
                    "length": '',
                    "level": '',
                    "moduleID": ''
                }];
            this.isOninit = 2;
            this.moduleInstance = [];
            this.newModInsFlag = 1;
            this.relaTabFlag = 0;
            this.topoGraphSelected = null;
            this.moduleOrInstance = 'module';
            this.type = 'viewModule';
            this.relaSelRow = '';
            this.editRelaFlag = false;
            this.showData();
            this.showDatas();
            this.cancelEdit();
            if (this.isClickNode) {
                this.show = 2;
                this.isClickNode = false;
            }
            else {
                this.show = 1;
            }
            this.getModuleRale();
            // this.getmoduleInstance()
            this.getAllModule();
            this.getAllRela();
            this.getAttrGroup();
            this.getAllRelaGroup();
            this.upFile1 = false;
            this.upFile2 = false;
            this.selectPage = 1;
            this.editRelaFlag = false;
            this.isRefresh = false;
        }
        else if (this.tabInfos == '' || this.tabInfos == undefined || !this.tabInfos) {
            this.isOninit = 1;
        }
    };
    //模型CI数据 不包括不可用
    CmdbModuleComponent.prototype.showData = function () {
        var _this = this;
        this.moduleInstanceName = [];
        var url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (datas) {
            if (datas["code"] == "000000") {
                _this.data = datas['data'];
                //模型CI表头
                for (var i in _this.data) {
                    _this.moduleInstanceName.push(datas['data'][i].attributesName);
                }
            }
        });
    };
    //显示模型属性数据 包括不可用
    CmdbModuleComponent.prototype.showDatas = function () {
        var _this = this;
        this.insRefData = {};
        var url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos + '&includeDisabed=true';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (datas) {
            if (datas["code"] == "000000") {
                _this.datas = datas['data'];
                _this.datas[0]['islabel'] = true; // 把名称的label变成true
                _this.allOptionData = {};
                _this.refData = [];
                var _loop_1 = function (par) {
                    if (par.attributesType == 'OPTION') {
                        var url_1 = 'moduleAttributes/getAttributesOption.do?attributesID=' + par.attributesID;
                        _this.CmdbService.getDataByFullUrl(url_1).subscribe(function (datass) {
                            if (datass["code"] == "000000") {
                                // let obj: any = {}
                                var str = datass['data'][0]['Value'];
                                var arr1 = str.split(','); // [ab, c, de]
                                // obj[par.attributesName] = arr1  //obj---key:attributesName value:[aa,ss,dd]
                                if (_this.allOptionData != {}) {
                                    var flag = false;
                                    if (!_this.allOptionData.hasOwnProperty(par.attributesName)) {
                                        _this.allOptionData[par.attributesName] = arr1;
                                    }
                                }
                                else {
                                    _this.allOptionData[par.attributesName] = arr1;
                                }
                                console.log(_this.allOptionData);
                            }
                            else {
                            }
                        });
                    }
                    else if (par.attributesType == 'REFERENCE') {
                        url = 'module/getAllModuleList.do?selected=' + par.attributesID;
                        _this.CmdbService.getDataByFullUrl(url).subscribe(function (datas) {
                            if (datas["code"] == "000000") {
                                // this.allModuleInfo = data['data']
                                var obj = {};
                                _this.allModuleInfo[par.attributesName] = datas['data'];
                                for (var _i = 0, _a = datas['data']; _i < _a.length; _i++) {
                                    var findId = _a[_i];
                                    if (findId.selected == 1) {
                                        var flag = false;
                                        for (var _b = 0, _c = _this.refData; _b < _c.length; _b++) {
                                            var ref = _c[_b];
                                            if (ref.hasOwnProperty(par.attributesName)) {
                                                flag = true;
                                            }
                                        }
                                        if (!flag) {
                                            obj[par.attributesName] = findId['ModuleID'].toString();
                                            _this.refData.push(obj);
                                        }
                                    }
                                }
                            }
                            else {
                            }
                        });
                        //CI取引用attrid发请求获取属性下引用模型中的CI                            
                        _this.getInsRef(par);
                    }
                };
                for (var _i = 0, _a = datas['data']; _i < _a.length; _i++) {
                    var par = _a[_i];
                    _loop_1(par);
                }
            }
            else {
            }
        });
        // this.data = data['data'];
        this.insKeyword = "";
    };
    //CI取引用attrid发请求获取属性下引用模型中的CI
    CmdbModuleComponent.prototype.getInsRef = function (attr) {
        var _this = this;
        var url = 'moduleAttributes/getAttributesReference.do?attributesID=' + attr.attributesID;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.insRefData[attr.instanceColumnName] = data.data;
            }
        });
    };
    //切换tab
    CmdbModuleComponent.prototype.showOrNot = function (state) {
        state == 1 ? this.showDatas() : state == 2 ? (this.getModuleRale(), this.cancelMouRela()) : state == 3 ? (this.curPage = 1, this.showDatas(), this.showData(), this.getmoduleInstance()) : (this.showFloatTip = null, this.showOption = false, this.showReference = false);
        this.show = state;
        this.upFile1 = false;
        this.upFile2 = false;
        this.selectPage = 1;
        this.relaTabFlag = 1;
        this.insKeyword = "";
    };
    //关系分组方法
    //获取所有关系分组
    CmdbModuleComponent.prototype.getAllRelaGroup = function (moduleID) {
        var _this = this;
        var url = '';
        if (moduleID && moduleID != undefined) {
            url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID;
        }
        else {
            url = 'ralationshipGroup/getRalationshipGroupList.do';
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.allRelaGroup = data['data'];
                if (_this.allRelaGroup.length > 0) {
                    _this.selRelaGp = _this.allRelaGroup[0]['ralationshipGroupID'];
                    _this.getAllRelaRole();
                    _this.getRoleInRelaGp();
                }
            }
        });
    };
    //获取所有关系分组不带role
    CmdbModuleComponent.prototype.getRelaGroupSel = function (moduleID) {
        var _this = this;
        var url = '';
        if (moduleID && moduleID != undefined) {
            url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID;
        }
        else {
            url = 'ralationshipGroup/getRalationshipGroupList.do';
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.allRelaGroup = data['data'];
            }
        });
    };
    //获取所有关系分组用的role
    CmdbModuleComponent.prototype.getAllRelaRole = function () {
        var _this = this;
        var url = '';
        url = 'ralationshipGroup/getRole.do?';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.allRelaRole = data['data'];
            }
        });
    };
    //获取关系分组下role
    CmdbModuleComponent.prototype.getRoleInRelaGp = function () {
        var _this = this;
        var roleData = {};
        var _loop_2 = function (group) {
            var url = 'ralationshipGroup/getRole.do?ralationshipGroupID=' + group.ralationshipGroupID;
            this_1.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data['code'] == '000000') {
                    roleData[group.ralationshipGroupID] = data.data;
                    _this.selRelaRole = roleData;
                }
            });
        };
        var this_1 = this;
        // roleData = this.selRelaRole
        for (var _i = 0, _a = this.allRelaGroup; _i < _a.length; _i++) {
            var group = _a[_i];
            _loop_2(group);
        }
    };
    //选择分组
    CmdbModuleComponent.prototype.changeRelaGp = function (id) {
        this.selRelaGp = id;
    };
    //编辑关系分组
    CmdbModuleComponent.prototype.editRelaGroup = function () {
        this.selRelaRole = {};
        this.newRelaGroup = false;
        this.editRelaG = false;
        this.getAllRelaGroup();
    };
    //新增关系分组
    CmdbModuleComponent.prototype.addRelaGroup = function () {
        this.newRelaGroup = true;
    };
    //保存关系组名
    CmdbModuleComponent.prototype.saveRGN = function (ind, parm) {
        var _this = this;
        var url = '', params = '';
        if (ind == 2) {
            if (this.editRGName['RalationshipGroupName'] == '') {
                toastr["warning"]('关系组名不可为空', "关系分组");
                return;
            }
            //编辑保存
            url = 'ralationshipGroup/modifyRalationshipGroupName.do?';
            params = 'ralationshipGroupID=' + this.editRGName['RalationshipGroupID'] + '&ralationshipGroupName=' + this.editRGName['RalationshipGroupName'];
            this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                if (data['code'] == '000000') {
                    swal("保存关系组名成功", "", "success");
                    _this.editRelaG = false;
                    _this.getAllRelaGroup();
                }
                else {
                    swal("保存失败", data.message, "error");
                }
            });
        }
        else {
            if (parm == '') {
                toastr["warning"]('关系组名不可为空', "关系分组");
                return;
            }
            //新建保存
            url = 'ralationshipGroup/addRalationshipGroup.do?';
            params = 'ralationshipGroupName=' + parm;
            this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                if (data['code'] == '000000') {
                    swal("保存关系组名成功", "", "success");
                    _this.newRelaGroup = false;
                    _this.getAllRelaGroup();
                    _this.editRGName = {};
                }
                else {
                    swal("保存失败", data.message, "error");
                }
            });
        }
    };
    //编辑关系分组名
    CmdbModuleComponent.prototype.editRGN = function (params) {
        this.editRelaG = true;
        this.editRGName = {
            RalationshipGroupID: params.ralationshipGroupID,
            RalationshipGroupName: params.ralationshipGroupName
        };
    };
    //退出编辑关系分组名
    CmdbModuleComponent.prototype.cancelEditRGN = function () {
        this.editRGName = {};
        this.editRelaG = false;
    };
    //保存关系分组
    CmdbModuleComponent.prototype.saveRelaGp = function () {
        var _this = this;
        //结果
        var obj = {};
        //遍历this.saveRole
        var arrKey = Object.keys(this.selRelaRole);
        //arrkey为属性组id数组
        for (var _i = 0, arrKey_1 = arrKey; _i < arrKey_1.length; _i++) {
            var arr = arrKey_1[_i];
            obj[arr] = [];
            for (var _a = 0, _b = this.selRelaRole[arr]; _a < _b.length; _a++) {
                var arr2 = _b[_a];
                obj[arr].push(arr2.RoleID);
            }
        }
        // for (let role of this.saveRole) {
        //     arr.push(role.RoleID)
        // }
        var url = 'ralationshipGroup/modifyRalationshipGroup.do?';
        var param = 'roleIDArray=' + JSON.stringify(obj);
        this.CmdbService.postDataByFullUrl(url, param).subscribe(function (data) {
            if (data['code'] == '000000') {
                swal("关系分组修改成功", "", "success");
                $('#editRelaGroup').modal('hide');
                _this.getAllRelaGroup();
                _this.getRoleInRelaGp();
                _this.selRelaRole = {};
            }
            else {
                swal("保存失败", data.message, "error");
            }
        });
    };
    //删除关系分组
    CmdbModuleComponent.prototype.delRGN = function (params) {
        // if (confirm('确定删除该分组？')) {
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
                var url = 'ralationshipGroup/deleteRalationshipGroup.do?ralationshipGroupID=' + params['ralationshipGroupID'];
                curThis.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                    if (data['code'] == '000000') {
                        swal("删除关系分组成功", "", "success");
                        curThis.getAllRelaGroup();
                        curThis.getRoleInRelaGp();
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
        // let url = 'ralationshipGroup/deleteRalationshipGroup.do?ralationshipGroupID=' + params['ralationshipGroupID']
        // this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        //     if (data['code'] == '000000') {
        //         toastr["success"]("删除关系分组成功", "关系分组");
        //         this.getAllRelaGroup()
        //         this.getRoleInRelaGp()
        //     } else {
        //         toastr["error"](data['message'], "关系分组");
        //     }
        // })
        // }
    };
    //关系分组结束
    //属性分组方法
    //获取模型属性分组
    CmdbModuleComponent.prototype.getAttrGroup = function () {
        var _this = this;
        var url = 'attributesGroup/getAttributesGroup.do';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.attrGroup = data['data'];
                _this.selGp = _this.attrGroup[0]['attributesGroupID'];
                _this.getAllRole();
                _this.getRoleInAttrGp();
            }
        });
    };
    //获取模型属性分组，CI点进去用的
    CmdbModuleComponent.prototype.getAttrGroupSel = function () {
        var _this = this;
        var url = 'attributesGroup/getAttributesGroup.do';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.attrGroup = data['data'];
            }
        });
    };
    //获取所有属性分组用的role
    CmdbModuleComponent.prototype.getAllRole = function () {
        var _this = this;
        var url = 'attributesGroup/getRole.do?';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.allRole = data['data'];
            }
        });
    };
    //获取分组下role
    CmdbModuleComponent.prototype.getRoleInAttrGp = function () {
        var _this = this;
        var roleData = {};
        var _loop_3 = function (group) {
            var url = 'attributesGroup/getRole.do?attributesGroupID=' + group.attributesGroupID;
            this_2.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data['code'] == '000000') {
                    roleData[group.attributesGroupID] = data.data;
                    _this.selRole = roleData;
                }
            });
        };
        var this_2 = this;
        // roleData = this.selRole
        for (var _i = 0, _a = this.attrGroup; _i < _a.length; _i++) {
            var group = _a[_i];
            _loop_3(group);
        }
    };
    //选择分组
    CmdbModuleComponent.prototype.changeGp = function (id) {
        this.selGp = id;
    };
    //编辑属性分组
    CmdbModuleComponent.prototype.editAttrGroup = function () {
        this.selRole = {};
        this.newAttrGroup = false;
        this.editAttrG = false;
        this.getAttrGroup();
    };
    //新增属性分组
    CmdbModuleComponent.prototype.addAttrGroup = function () {
        this.newAttrGroup = true;
    };
    //保存属性组名
    CmdbModuleComponent.prototype.saveAGN = function (ind, parm) {
        var _this = this;
        var url = '', params = '';
        if (ind == 2) {
            //编辑保存
            if (this.editAGName['attributesGroupName'] == '') {
                toastr["warning"]('属性组名不可为空', "属性分组");
                return;
            }
            url = 'attributesGroup/modifyAttributesGroupName.do?';
            params = 'attributesGroupID=' + this.editAGName['attributesGroupID'] + '&attributesGroupName=' + this.editAGName['attributesGroupName'];
            this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                if (data['code'] == '000000') {
                    swal("保存属性组名成功", "", "success");
                    _this.selGp = _this.editAGName['attributesGroupID'];
                    _this.editAttrG = false;
                    _this.getAttrGroup();
                    _this.getRoleInAttrGp();
                    _this.editAGName = {};
                }
                else {
                    swal("保存失败", data.message, "error");
                }
            });
        }
        else {
            if (parm == '') {
                toastr["warning"]('属性组名不可为空', "属性分组");
                return;
            }
            //新建保存
            url = 'attributesGroup/addAttributesGroup.do?';
            params = '&attributesGroupName=' + parm;
            this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                if (data['code'] == '000000') {
                    swal("保存属性组名成功", "", "success");
                    _this.newAttrGroup = false;
                    _this.getAttrGroup();
                    _this.getRoleInAttrGp();
                }
                else {
                    swal("保存失败", data.message, "error");
                }
            });
        }
    };
    //编辑属性分组名
    CmdbModuleComponent.prototype.editAGN = function (params) {
        this.editAttrG = true;
        this.editAGName = {
            attributesGroupID: params.attributesGroupID,
            attributesGroupName: params.attributesGroupName
        };
    };
    //退出编辑属性分组名
    CmdbModuleComponent.prototype.cancelEditAGN = function () {
        this.editAGName = {};
        this.editAttrG = false;
    };
    //保存属性分组
    CmdbModuleComponent.prototype.saveAttrGp = function () {
        var _this = this;
        //结果
        var obj = {};
        //遍历this.selRole的key作为结果的key发给服务
        var arrKey = Object.keys(this.selRole);
        //arrkey为属性组id数组
        for (var _i = 0, arrKey_2 = arrKey; _i < arrKey_2.length; _i++) {
            var arr = arrKey_2[_i];
            obj[arr] = [];
            for (var _a = 0, _b = this.selRole[arr]; _a < _b.length; _a++) {
                var arr2 = _b[_a];
                obj[arr].push(arr2.RoleID);
            }
        }
        // for (let role of this.saveRole) {
        //     arr.push(role.RoleID)
        // }
        var url = 'attributesGroup/modifyAttributesGroup.do?';
        var param = 'roleIDArray=' + JSON.stringify(obj);
        this.CmdbService.postDataByFullUrl(url, param).subscribe(function (data) {
            if (data['code'] == '000000') {
                swal("属性分组修改成功", "", "success");
                $('#editAttrGroup').modal('hide');
                _this.getAttrGroup();
                _this.getRoleInAttrGp();
                _this.selRole = {};
            }
            else {
                swal("保存失败", data.message, "error");
            }
        });
    };
    //退出编辑属性定义
    CmdbModuleComponent.prototype.cancelEdit = function () {
        this.show = 1;
        this.showDatas();
    };
    //删除属性分组
    CmdbModuleComponent.prototype.delAGN = function (params) {
        var curThis = this;
        swal({
            title: '是否删除此属性分组？',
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
                var url = 'attributesGroup/deleteAttributesGroup.do?attributesGroupID=' + params['attributesGroupID'];
                curThis.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                    if (data['code'] == '000000') {
                        swal("删除属性分组成功", "", "success");
                        curThis.getAttrGroup();
                        curThis.getRoleInAttrGp();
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
    //属性分组结束
    //接受子组件的选中role
    CmdbModuleComponent.prototype.getSelOpn = function (event) {
        //event： arr-->obj
        this.selRole[this.selGp] = event;
        console.log('in' + this.selRole);
    };
    //接受子组件的选中raletionship
    CmdbModuleComponent.prototype.getSelRale = function (event) {
        this.saveRole = event;
        console.log('in' + event);
    };
    //新建属性定义
    CmdbModuleComponent.prototype.addNewAttr = function () {
        if (this.showOption) {
            toastr["warning"]("请先确定下拉菜单设置值", "提示：");
            return;
        }
        else if (this.showReference) {
            toastr["warning"]("请先确定引用设置值", "提示：");
            return;
        }
        for (var i = 0; i < this.datas.length; i++) {
            if (this.datas[i].attributesName == '') {
                toastr["warning"]("第" + ("" + (i + 1)) + '条属性名不可为空', "提示:");
                return;
            }
        }
        // this.indID = '#' + (this.datas.length + 1).toString()
        var obj = {
            "attributesName": '',
            "instanceColumnName": ' ',
            "attributesType": '',
            'attributesGroupID': 0,
            "attributesGroupName": "公共属性",
            "createTime": new Date().valueOf(),
            "createUser": "admin",
            "attributesID": '',
            "isCode": false,
            "isRequired": false,
            "islabel": false,
            "issable": true,
            "length": 0,
            "level": this.datas.length + 1,
            "moduleID": this.tabInfos
        };
        this.datas.push(obj);
        // this.datas.unshift(obj)
    };
    //保存属性
    //@attributes @option @reference
    CmdbModuleComponent.prototype.saveModelAttr = function () {
        var _this = this;
        if (this.showOption) {
            toastr["warning"]("请先确认下拉菜单设置值", "提示：");
            return;
        }
        else if (this.showReference) {
            toastr["warning"]("请先确认引用设置值", "提示：");
            return;
        }
        //各种验证 checkFlag
        var optionDatas = [];
        for (var i in this.datas) {
            if (this.datas[i]['attributesName'] == '' || this.datas[i]['attributesName'] == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.datas[i]['attributesName']))) {
                toastr["warning"]("请输入正确的属性名", "提示：");
                document.getElementsByName("attributesName")[0].focus();
                return;
            }
            else if (this.datas[i]['attributesType'] == '' || this.datas[i]['attributesType'] == undefined) {
                toastr["warning"]("属性类型不可为空", "提示：");
                document.getElementsByName("attributesType")[0].focus();
                return;
            }
            if (this.datas[i].attributesType == 'OPTION') {
                //验证非空 二是去除后来改变属性类型的属性
                // this.allOptionData.toString()
                var opts = [];
                opts = [];
                if (!this.allOptionData.hasOwnProperty(this.datas[i].attributesName)) {
                    continue;
                }
                else if (this.allOptionData[this.datas[i].attributesName].length == 0) {
                    toastr["warning"]((this.datas[i].attributesName) + "的下拉菜单设置值不可为空", "提示：");
                    return;
                }
                else {
                    for (var _i = 0, _a = this.allOptionData[this.datas[i].attributesName]; _i < _a.length; _i++) {
                        var everyOpt = _a[_i];
                        //判断每一个下拉是否空
                        if (everyOpt == '') {
                            toastr["warning"]((this.datas[i].attributesName) + "的下拉菜单设置值不可为空", "提示：");
                            return;
                        }
                    }
                    //把逗号都去掉
                    for (var _b = 0, _c = this.allOptionData[this.datas[i].attributesName]; _b < _c.length; _b++) {
                        var optss = _c[_b];
                        opts.push(optss.replace(new RegExp(/(,)/g), '，'));
                    }
                    var objs = {};
                    objs[this.datas[i].attributesName] = opts;
                    optionDatas.push(objs);
                }
            }
            else if (this.datas[i].attributesType == 'REFERENCE') {
                //此处判断引用空值情况
                var empFlag = false;
                var flag = false;
                for (var _d = 0, _e = this.refData; _d < _e.length; _d++) {
                    var ref = _e[_d];
                    if (ref.hasOwnProperty(this.datas[i].attributesName)) {
                        flag = true;
                    }
                    if (ref.hasOwnProperty(this.datas[i].attributesName) && ref[this.datas[i].attributesName] == '') {
                        flag = false;
                        break;
                    }
                }
                if (!flag) {
                    toastr["warning"]((this.datas[i].attributesName) + "的引用设置值不可为空", "提示：");
                    return;
                }
            }
        }
        var refdatas = [];
        for (var i in this.datas) {
            if (this.datas[i].attributesType == 'REFERENCE') {
                for (var _f = 0, _g = this.refData; _f < _g.length; _f++) {
                    var ref = _g[_f];
                    if (ref.hasOwnProperty(this.datas[i].attributesName)) {
                        refdatas.push(ref);
                    }
                }
            }
        }
        var url = 'moduleAttributes/modifyAttributes.do?moduleID=' + this.tabInfos + '&confirm=' + 0;
        var params = '&attributes=' + JSON.stringify(this.datas) + '&option=' + JSON.stringify(optionDatas) + '&reference=' + JSON.stringify(refdatas);
        this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
            if (data["code"] == "000000") {
                swal("保存属性成功", "", "success");
                _this.showData();
                _this.showDatas();
                // this.allOptionData = {}
                _this.optionData = null;
                _this.optionEdit = null;
                _this.show = 1;
            }
            else if (data['code'] == '000002') {
                //判断是否改动类型，确认修改类型后再发一次请求
                var curThis_1 = _this;
                swal({
                    title: data['message'],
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
                        var url_2 = 'moduleAttributes/modifyAttributes.do?moduleID=' + curThis_1.tabInfos + '&confirm=' + 1;
                        var params_1 = '&attributes=' + JSON.stringify(curThis_1.datas) + '&option=' + JSON.stringify(optionDatas) + '&reference=' + JSON.stringify(refdatas);
                        curThis_1.CmdbService.postDataByFullUrl(url_2, params_1).subscribe(function (data) {
                            if (data['code'] == '000000') {
                                swal("保存属性成功", "", "success");
                                curThis_1.showDatas();
                                curThis_1.showData();
                                // curThis.allOptionData = null
                                curThis_1.optionData = null;
                                curThis_1.optionEdit = null;
                                curThis_1.show = 1;
                            }
                            else {
                                swal("保存失败", data.message, "error");
                            }
                        });
                    }
                    else {
                        return;
                    }
                });
            }
            else {
                swal("保存失败", data.message, "error");
            }
        });
    };
    //删除行
    CmdbModuleComponent.prototype.removeModelRow = function (sel) {
        //如果改行未键入名字 则直接删除
        if (sel.attributesName == '') {
            if (this.allOptionData.hasOwnProperty(sel.attributesName)) {
                delete this.allOptionData[sel.attributesName];
            }
            this.datas.splice(sel['level'] - 1, 1);
            this.datas.forEach(function (arr, i) {
                arr['level'] = i + 1;
            });
        }
        else {
            var curThis_2 = this;
            swal({
                title: '确定删除此属性吗？',
                text: "属性类型会清空所有该模型CI下的当前属性值，是否确认修改？",
                type: "warning",
                showCancelButton: true,
                confirmButtonClass: "btn-danger",
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                closeOnConfirm: true,
                closeOnCancel: true
            }, function (isConfirm) {
                if (isConfirm) {
                    if (curThis_2.allOptionData.hasOwnProperty(sel.attributesName)) {
                        delete curThis_2.allOptionData[sel.attributesName];
                    }
                    curThis_2.datas.splice(sel['level'] - 1, 1);
                    curThis_2.datas.forEach(function (arr, i) {
                        arr['level'] = i + 1;
                    });
                }
                else {
                    return;
                }
            });
        }
    };
    //当下拉框选择下拉菜单时候弹出框编辑选项信息 当选择引用时弹出下拉框
    CmdbModuleComponent.prototype.modChangeOpt = function (selData, ind) {
        var _this = this;
        this.draggable = false;
        this.rowInd = ind;
        // if (this.showOption) {
        //     toastr["warning"]("请先确定下拉菜单设置值", "提示：");
        //     return
        // } else if (this.showReference) {
        //     toastr["warning"]("请先确定引用设置值", "提示：");
        //     return
        // }
        if (selData.attributesName == '') {
            toastr["warning"]("请输入属性名称", "提示：");
            return;
        }
        // console.log(selOpt)
        if (selData.attributesType == 'OPTION') {
            this.showFloatTip = ind;
            this.showOption = true;
            this.options = '';
            this.typeName = '下拉菜单';
            this.showOption = true;
            this.showReference = false;
            this.optionName = selData.attributesName;
            //判断是否新建
            // this.optionData[selData.attributesName] = ['']
            this.optionEdit = [];
        }
        else if (selData.attributesType == 'REFERENCE') {
            this.showFloatTip = ind;
            this.showReference = true;
            if (selData.attributesName == '') {
                toastr["warning"]("请输入属性名称", "提示：");
                return;
            }
            this.typeName = '引用';
            //判断是否新建
            this.showOption = false;
            this.showReference = true;
            this.attrModuleSel[selData.attributesName] = '';
            this.optionName = selData.attributesName;
            var url = 'module/getAllModuleList.do?selected=' + '';
            //发请求取所有模型
            this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data["code"] == "000000") {
                    _this.allModuleInfo[selData.attributesName] = data['data'];
                }
                else {
                }
            });
        }
        else {
            this.showOption = false;
            this.showReference = false;
            for (var i = 0; i < this.refData.length; i++) {
                if (this.refData[i].hasOwnProperty(selData.attributesName)) {
                    this.refData.splice(i, 1);
                    return;
                }
            }
            if (this.allOptionData.hasOwnProperty(selData.attributesName)) {
                delete this.allOptionData[selData.attributesName];
                return;
            }
        }
    };
    //增加一行row
    CmdbModuleComponent.prototype.addOptRow = function () {
        this.optionEdit.push({ value: this.options });
        this.options = '';
    };
    //编辑opt
    CmdbModuleComponent.prototype.editOptOrRef = function (row, ind) {
        var _this = this;
        if (row.attributesType != 'OPTION' && row.attributesType != 'REFERENCE') {
            return;
        }
        this.draggable = false;
        // if (this.showOption) {
        //     toastr["warning"]("请先确定下拉菜单设置值", "提示：");
        //     return
        // } else if (this.showReference) {
        //     toastr["warning"]("请先确定引用设置值", "提示：");
        //     return
        // }
        if (row.attributesType == 'OPTION') {
            if (this.rowInd == ind && this.showOption) {
                return;
            }
            this.rowInd = ind;
            this.showFloatTip = ind;
            this.typeName = '下拉菜单';
            this.options = '';
            this.optionName = row.attributesName;
            this.showReference = false;
            this.showOption = true;
            this.optionEdit = [];
            if (this.allOptionData.hasOwnProperty(row.attributesName)) {
                //ii:["grrrrr", "ttttt"]
                var obj = {};
                for (var i = 0; i < this.allOptionData[this.optionName].length; i++) {
                    var newObj = new Object();
                    newObj['value'] = this.allOptionData[this.optionName][i];
                    this.optionEdit.push(newObj);
                }
                return;
            }
            //如果allOptionData中没有名称对应数据 发请求get 新建属性没有这种情况 只能是已有属性 发请求获取已有数据
            //获取已经有的下拉菜单自定义内容
            var url = 'moduleAttributes/getAttributesOption.do?attributesID=' + row.attributesID;
            this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data["code"] == "000000") {
                    // this.optionData[row.attributesName] = data['data']['Value']
                    var obj = {};
                    for (var i = 0; i < data['data']['Value'].length; i++) {
                        obj['value'] = data['data']['Value'][i];
                        _this.optionEdit.push(obj);
                    }
                }
                else {
                }
            });
        }
        else {
            if (this.rowInd == ind && this.showReference) {
                return;
            }
            this.rowInd = ind;
            //编辑ref 显示所有模型名称 查询的情况：
            // 1 新建属性不带id  
            // 2 新建后第二次改动 从refData中取value  
            // 3 已有属性改为ref类型后第二次改动 从refData中取value 
            // 4 本身是ref类型第一次改动 发请求 
            // 5 本身是ref类型第二次改动 从refData中取value
            this.typeName = '引用';
            this.showFloatTip = ind;
            this.showReference = true;
            this.showOption = false;
            this.optionName = row.attributesName;
            if (this.attrModuleSel.hasOwnProperty(row.attributesName)) {
                return;
            }
            for (var _i = 0, _a = this.allModuleInfo[row.attributesName]; _i < _a.length; _i++) {
                var obj = _a[_i];
                //取得selected为1的模型id 放到refData中初始化显示
                if (obj['selected'] == 1) {
                    this.attrModuleSel[row.attributesName] = obj.ModuleID;
                }
            }
            if (this.allModuleInfo.hasOwnProperty(row.attributesName)) {
                //已经有了就跳出方法
                return;
            }
            //如果allModuleInfo中没有名称对应数据 发请求get 分新建和已有两种情况
            var url = '';
            if (row.attributesID == '') {
                //新建 发请求获取所有module信息
                url = 'module/getAllModuleList.do?selected=' + '';
            }
            else {
                url = 'module/getAllModuleList.do?selected=' + row.attributesID;
            }
            this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data["code"] == "000000") {
                    // this.allModuleInfo = data['data']
                    // let obj1: any = {}
                    // obj1[row.attributesName] = data['data']
                    _this.allModuleInfo[row.attributesName] = data['data'];
                }
                else {
                }
            });
        }
    };
    //选择引用模型 判断refData中有没有这个key
    CmdbModuleComponent.prototype.chooseRef = function (id) {
        for (var _i = 0, _a = this.refData; _i < _a.length; _i++) {
            var ref = _a[_i];
            if (ref.hasOwnProperty(this.optionName)) {
                ref[this.optionName] = this.attrModuleSel[this.optionName];
                return;
            }
        }
        var obj = {};
        obj[this.optionName] = this.attrModuleSel[this.optionName];
        this.refData.push(obj);
    };
    //移除一行数据
    CmdbModuleComponent.prototype.removeOptRow = function (ind) {
        // this.optionData[this.optionName].splice(ind, 1)
        this.optionEdit.splice(ind, 1);
    };
    //保存浮动框 
    CmdbModuleComponent.prototype.cancelOption = function () {
        this.showFloatTip = null;
        this.draggable = true;
        if (this.showOption) {
            this.showOption = false;
            // this.optionData[this.optionName] = []
            var arr = [];
            for (var _i = 0, _a = this.optionEdit; _i < _a.length; _i++) {
                var obj = _a[_i];
                arr.push(obj.value);
            }
            // this.optionData[this.optionName] = []
            if (this.allOptionData.hasOwnProperty(this.optionName)) {
                //已经存在的arr替换
                this.allOptionData[this.optionName] = arr;
                return;
            }
            //不存在的push
            this.allOptionData[this.optionName] = arr;
        }
        else if (this.showReference) {
            this.showReference = false;
            console.log(this.refData);
        }
    };
    //获取原来attrname值
    CmdbModuleComponent.prototype.getPreName = function (preName, type) {
        //在获取焦点是移除拖动
        this.draggable = false;
        console.log(preName);
        if (type == 'OPTION') {
            this.attrPreName = preName;
        }
        else if (type == 'REFERENCE') {
            this.attrPreName = preName;
        }
        else {
            return;
        }
    };
    //获取现在attrname值
    CmdbModuleComponent.prototype.getCurName = function (curName, type) {
        //失去焦点添加拖动
        this.draggable = true;
        console.log(curName);
        if (type == 'OPTION') {
            if (this.allOptionData.hasOwnProperty(this.attrPreName)) {
                var obj = {};
                this.allOptionData[curName] = this.allOptionData[this.attrPreName];
                delete this.allOptionData[this.attrPreName];
            }
        }
        else if (type == 'REFERENCE') {
            this.optionName = curName;
            if (this.attrPreName == '') {
                this.allModuleInfo[curName] = this.allModuleDatas;
                return;
            }
            this.allModuleInfo[curName] = this.allModuleInfo[this.attrPreName];
            delete this.allModuleInfo[this.attrPreName];
            for (var i = 0; i < this.refData.length; i++) {
                if (this.refData[i].hasOwnProperty(this.attrPreName)) {
                    var obj = {};
                    obj[curName] = this.refData[i][this.attrPreName];
                    this.refData.push(obj);
                    this.refData.splice(i, 1);
                }
            }
        }
        else {
            return;
        }
    };
    //拖动
    CmdbModuleComponent.prototype.dragRow = function (ind) {
        // if(this.showReference||this.showOption){
        //     toastr["warning"]('请先', "提示：");
        // }
        console.log('drag' + ind); //起的序号
        this.curRowID = ind;
    };
    CmdbModuleComponent.prototype.dropRow = function (ind) {
        if (ind == 0 || this.curRowID == 0) {
            toastr["warning"]('名称必须至于首位，不可移动', "提示：");
            return;
        }
        console.log('drop' + ind);
        //落下时先移除原本行
        var curRow = this.datas.splice(this.curRowID, 1);
        //再把原本行插入新的位置
        this.datas.splice(ind, 0, curRow[0]);
        //向上拖
        for (var i = 0; i < this.datas.length; i++) {
            this.datas[i].level = (i + 1);
        }
    };
    CmdbModuleComponent.prototype.dragoverRow = function (ind) {
        // console.log('dragover' + ind)
        event.preventDefault();
    };
    // 关系拖动
    //拖动
    CmdbModuleComponent.prototype.dragRela = function (ind) {
        // if(this.showReference||this.showOption){
        //     toastr["warning"]('请先', "提示：");
        // }
        console.log('drag' + ind); //起的序号
        this.curRowID = ind;
    };
    CmdbModuleComponent.prototype.dropRela = function (ind) {
        console.log('drop' + ind);
        //落下时先移除原本行
        var curRow = this.relaData.splice(this.curRowID, 1);
        //再把原本行插入新的位置
        this.relaData.splice(ind, 0, curRow[0]);
        //向上拖
        for (var i = 0; i < this.relaData.length; i++) {
            this.relaData[i].selectedModuleLevel = (i + 1);
        }
        // 落下发请求
        var url = 'ralationship/modifyModuleRalaitionshipLevel.do?';
        var param = 'modifyLevelJson=' + JSON.stringify(this.relaData);
        this.CmdbService.postDataByFullUrl(url, param).subscribe(function (data) {
            if (data.code == '000000') {
                toastr["success"]('关系排序保存成功', "提示：");
            }
            else {
                toastr["error"]('data.message', "提示：");
            }
        });
    };
    CmdbModuleComponent.prototype.dragoverRela = function (ind) {
        // console.log('dragover' + ind)
        event.preventDefault();
    };
    //获取当前模型关系
    CmdbModuleComponent.prototype.getModuleRale = function () {
        var _this = this;
        var url = 'ralationship/getModuleRalationshipList.do?selectedModuleID=' + this.tabInfos;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            _this.relaData = data['data'];
            if (data["code"] == "000000") {
                if (_this.relaData.length > 0) {
                    _this.topoGraphSelected = {
                        "topologyJson": [{
                                "id": "module_" + _this.relaData[0].selectedModuleID,
                                "parent": null,
                                "image": _this.relaData[0].selectedModuleImagePath,
                                "state": "0",
                                "element": "node",
                                "name": _this.relaData[0].selectedModule
                            }]
                    };
                    var nodeString = '';
                    var linkString = '';
                    for (var i = 0; i < _this.relaData.length; i++) {
                        var element = void 0;
                        var nodeId = "module_" + (_this.relaData[i].ralationshipModuleID == _this.relaData[i].selectedModuleID ? _this.relaData[i].ralationshipModuleID + "_self" : _this.relaData[i].ralationshipModuleID);
                        if (nodeString.indexOf(nodeId) < 0) {
                            element = {
                                "id": nodeId,
                                "parent": null,
                                "image": _this.relaData[i].ralationshipModuleImagePath,
                                "state": "0",
                                "element": "node",
                                "name": _this.relaData[i].ralationshipModule
                            };
                            _this.topoGraphSelected.topologyJson.push(element);
                        }
                        nodeString += nodeId;
                        var linkID = "link%%" + _this.relaData[i].ralationshipID;
                        if (linkString.indexOf(linkID) >= 0) {
                            linkID += "_self";
                        }
                        linkString += linkID;
                        element = {
                            "id": linkID,
                            "name": _this.relaData[i].ralationshipTypeName,
                            "arrow": _this.relaData[i].ralationshipLevelName == "上层关系" ? "10" : "01",
                            "style": _this.relaData[i].style,
                            "from": "module_" + _this.relaData[i].selectedModuleID,
                            "to": "module_" + (_this.relaData[i].ralationshipModuleID == _this.relaData[i].selectedModuleID ? _this.relaData[i].ralationshipModuleID + "_self" : _this.relaData[i].ralationshipModuleID),
                            "element": "link",
                            "limitCoditionName": _this.relaData[i].limitCoditionName,
                        };
                        _this.topoGraphSelected.topologyJson.push(element);
                    }
                    linkString = null;
                    _this.relaTabFlag == 0 || _this.relaTabFlag == 2 ? _this.relaTabFlag = 2 : _this.relaTabFlag = 1;
                }
            }
            else {
                toastr["warning"]("获取当前模型关系出现异常！", "获取模型关系");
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
    //更新当前选择的模型ID，切换拓扑显示内容，同时改变模型选择数及对应的属性和关系等内容
    CmdbModuleComponent.prototype.getSelectedModuleID = function (selectedModuleID) {
        if (selectedModuleID.indexOf("module_") >= 0) {
            this.tabInfos = selectedModuleID.substring(7, selectedModuleID.length);
            this.event.emit(this.tabInfos);
            this.isClickNode = true;
        }
    };
    //获取所有模型
    CmdbModuleComponent.prototype.getAllModule = function () {
        var _this = this;
        var url = 'module/getModuleCandidate.do?moduleID=' + this.tabInfos;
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
        if (this.allRelaData.length > 0 && this.allModule.length > 0 && this.tabInfos != undefined) {
            this.newRelaData = {
                "ralationshipTypeID": this.allRelaData[0]['ralationshipTypeID'],
                "selectedModuleID": this.tabInfos,
                "ralationshipModuleID": '',
                "ralationshipLevel": 0,
                "ralationshipGroupID": 0,
                "limitCodition": 0,
                "isSystemDefined": 'false'
            };
        }
        else {
            return false;
        }
    };
    //保存新建模型间关系
    CmdbModuleComponent.prototype.saveRela = function () {
        var _this = this;
        if (this.newRelaData['ralationshipModuleID'] == '') {
            toastr["warning"]('关系模型不可为空', "提示：");
            return;
        }
        for (var _i = 0, _a = this.allModule; _i < _a.length; _i++) {
            var modData = _a[_i];
            if (modData.moduleName == this.newRelaData['ralationshipModuleID']) {
                this.newRelaData['ralationshipModuleID'] = modData.moduleID;
            }
        }
        var url = 'ralationship/addModuleRalaitionship.do';
        var params = 'addJson=' + JSON.stringify(this.newRelaData);
        this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
            if (data['code'] == '000000') {
                $('#newRelaModal').modal('hide');
                swal("新建模型关系成功", "", "success");
                _this.relaTabFlag = 0;
                _this.getModuleRale();
            }
            else {
                swal("保存失败", data.message, "error");
                for (var _i = 0, _a = _this.allModule; _i < _a.length; _i++) {
                    var modData = _a[_i];
                    if (modData.moduleID == _this.newRelaData['ralationshipModuleID']) {
                        _this.newRelaData['ralationshipModuleID'] = modData.moduleName;
                    }
                }
            }
        });
    };
    //编辑模型建关系
    CmdbModuleComponent.prototype.editMouRela = function (row) {
        this.editRelaFlag = true;
        this.relaSelRow = row.ralationshipID;
        this.ralationshipTypeID = row.ralationshipTypeID;
        this.ralationshipGroupID = row.ralationshipGroupID;
    };
    //保存模型间关系
    CmdbModuleComponent.prototype.saveMouRela = function (row) {
        var _this = this;
        var obj = {
            ralationshipID: row.ralationshipID,
            ralationshipTypeID: this.ralationshipTypeID,
            ralationshipGroupID: this.ralationshipGroupID,
            selectedModuleID: this.tabInfos,
            ralationshipModuleID: row.ralationshipModuleID
        };
        var url = 'ralationship/modifyModuleRalaitionship.do';
        var params = 'modifyJson=' + JSON.stringify(obj);
        this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.getModuleRale();
                swal("保存成功", "", "success");
                _this.editRelaFlag = false;
                _this.relaSelRow = '';
            }
            else {
                swal("保存失败", data.message, "error");
            }
        });
    };
    //取消编辑
    CmdbModuleComponent.prototype.cancelMouRela = function () {
        this.editRelaFlag = false;
        this.relaSelRow = '';
        this.ralationshipTypeID = '';
        this.ralationshipGroupID = '';
    };
    //删除模型间关系
    CmdbModuleComponent.prototype.deleteMouRela = function (id) {
        var curThis = this;
        swal({
            title: '确定要删除该关系吗？',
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
                var url = 'ralationship/deleteModuleRalaitionship.do?ralationshipID=' + id;
                curThis.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                    if (data["code"] == "000000") {
                        curThis.getModuleRale();
                        swal("删除成功", "", "success");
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
    //切换模型关系展示方式
    CmdbModuleComponent.prototype.relaTab = function (ind) {
        //ind为1是表格展示
        this.getModuleRale();
        ind == 1 ? this.relaTabFlag = 1 : this.relaTabFlag = 2, this.editRelaFlag = false, this.editRelaFlag = false, this.relaSelRow = '';
    };
    //模型CI页分页
    CmdbModuleComponent.prototype.pageChange = function (selectPage) {
        if (selectPage != undefined && Number(selectPage) != this.selectPage) {
            this.selectPage = Number(selectPage);
            this.getmoduleInstance();
        }
    };
    //回车或点搜索图标时获取模型CI数据表
    CmdbModuleComponent.prototype.getmoduleInstanceKeyEnter = function () {
        if (this.insKeyword != '') {
            this.selectPage = 1;
        }
        this.getmoduleInstance();
    };
    //获取模型CI数据表
    CmdbModuleComponent.prototype.getmoduleInstance = function () {
        var _this = this;
        var url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&pageSize=16&pageNum=' + this.selectPage;
        var param = 'keyword=' + this.insKeyword;
        this.CmdbService.postDataByFullUrl(url, param).subscribe(function (data) {
            if (data['code'] == '000000') {
                if (data.data.resultSet.length == 0) {
                    toastr["warning"]('无匹配CI信息', "提示：");
                }
                _this.moduleInst = data['data'];
                _this.moduleInstance = data['data']['resultSet'];
                _this.totalPage = data['data'].pageCount;
                _this.totalNumber = data['data'].rowCount;
                _this.curPage = data['data'].currPage;
                _this.getInstanceCheckbox(data['data']['resultSet']);
            }
        });
    };
    //查询CIinput为空
    CmdbModuleComponent.prototype.sechIns = function (event) {
        console.log(event);
        if (event.keyCode == '8' && this.insKeyword == '') {
            this.getmoduleInstance();
        }
    };
    //模型CI复选框
    CmdbModuleComponent.prototype.getInstanceCheckbox = function (datas) {
        this.allInsCheck = false;
        this.instanceCheckbox = [];
        for (var _i = 0, datas_1 = datas; _i < datas_1.length; _i++) {
            var data = datas_1[_i];
            this.instanceCheckbox.push({
                select: false,
                ID: data.ID
            });
        }
    };
    //全选复选框
    CmdbModuleComponent.prototype.selectAllIns = function () {
        if (this.allInsCheck) {
            //全选状态
            for (var _i = 0, _a = this.instanceCheckbox; _i < _a.length; _i++) {
                var check = _a[_i];
                check.select = true;
            }
        }
        else {
            for (var _b = 0, _c = this.instanceCheckbox; _b < _c.length; _b++) {
                var check = _c[_b];
                check.select = false;
            }
        }
    };
    //删除CI通过复选框
    CmdbModuleComponent.prototype.deleteInsByCheck = function () {
        console.log(this.instanceCheckbox);
        var curP = this.selectPage;
        var curThis = this;
        var result = [];
        //记录删除数量 与当页总数比较
        var count = 0;
        for (var _i = 0, _a = this.instanceCheckbox; _i < _a.length; _i++) {
            var checkbox = _a[_i];
            if (checkbox.select) {
                result.push(checkbox.ID);
                count += 1;
            }
        }
        if (count < this.instanceCheckbox.length) {
            count = 0;
        }
        swal({
            title: '确定删除选中CI吗？',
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
                var url = 'instance/deleteInstance.do?moduleID=' + curThis.tabInfos + '&instanceID=' + result;
                curThis.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                    if (data['code'] == '000000') {
                        swal("删除CI成功", "", "success");
                        curThis.instanceChange.emit(Math.random());
                        if (curP == 1) {
                            //如果当前是第一页 页数仍传第一页
                            curThis.curPage = 1;
                            curThis.pageChange(1);
                            curThis.selectPage = 1;
                            curThis.getmoduleInstance();
                        }
                        else if (count == 0) {
                            //没有删完这一页所有CI时 还是发请求停在这一页
                            curThis.selectPage = curP;
                            curThis.pageChange(curP);
                            curThis.getmoduleInstance();
                        }
                        else {
                            //删完此页 回上一页
                            curThis.pageChange(curP - 1);
                            curThis.selectPage = curP - 1;
                            curThis.getmoduleInstance();
                        }
                        curThis.showDatas();
                    }
                    else {
                        swal("删除失败", data.message, "error");
                        return false;
                    }
                });
            }
            else {
                return;
            }
        });
    };
    //导入 1属性 2CI
    CmdbModuleComponent.prototype.importModule = function (ind, flag, event) {
        if (ind == 1) {
            this.upFile1 = flag;
            this.fileList = event.target.files;
            console.log(this.fileList);
        }
        else if (ind == 2) {
            //CI
            this.upFile2 = flag;
            this.fileList = event.target.files;
        }
    };
    //隐藏上传btn
    CmdbModuleComponent.prototype.disUploadBtn = function (ind, flag) {
        if (ind == 1) {
            this.upFile1 = flag;
        }
        else {
            this.upFile2 = flag;
        }
    };
    // 定义事件，上传文件     
    CmdbModuleComponent.prototype.uploadfile = function (ind) {
        var _this = this;
        var file = this.fileList[0];
        var formData = new FormData();
        formData.append('file', file, file.name);
        // 开始上传     
        if (ind == 1) {
            var url = 'moduleAttributes/importAttribute.do?moduleID=' + this.tabInfos;
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(function (data) {
                if (data['code'] == '000000') {
                    swal("上传成功", "", "success");
                    _this.showDatas();
                    _this.upFile1 = false;
                    $('#closeUpload1').click();
                }
                else {
                    swal("导入失败", data.message, "error");
                    _this.upFile1 = false;
                    $('#closeUpload1').click();
                }
            });
        }
        else {
            //CI
            var url = 'instance/importInstance.do?moduleID=' + this.tabInfos;
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(function (data) {
                if (data['code'] == '000000') {
                    swal("上传成功", "", "success");
                    _this.selectPage = 1;
                    _this.showDatas();
                    _this.upFile2 = false;
                    _this.getmoduleInstance();
                    $('#closeUpload2').click();
                }
                else {
                    swal("导入失败", data.message, "error");
                    _this.upFile2 = false;
                    $('#closeUpload2').click();
                }
            });
        }
    };
    //导出 1属性 2CI
    CmdbModuleComponent.prototype.exportModule1 = function () {

         var url = 'moduleAttributes/exportAttribute.do?moduleID=' + this.tabInfos;
         window.open(config.webServer + url);
    
    };

    //导出 2属性 
    CmdbModuleComponent.prototype.exportModule2 = function () {
       
        //CI
        var url = 'instance/exportInstance.do?moduleID=' + this.tabInfos;
        window.open(config.webServer + url);

    };
    
    //下载模板 1属性 2CI
    CmdbModuleComponent.prototype.downLoadSimple = function (ind) {
        if (ind == 1) {
            var url = 'moduleAttributes/downloadAttribute.do';
            window.open(config.webServer + url);
        }
        else {
            //CI
            var url = 'instance/downloadInstanceTemplate.do?moduleID=' + this.tabInfos;
            window.open(config.webServer + url);
        }
    };
    ////CI啊CI
    /*获取当前模型所有数据
    带insID为编辑CI 返回数据中instance select中true则为已关联实力 要在table中展示
    不带则为新建CI instance中所有select均为false table数据为空
    */
    CmdbModuleComponent.prototype.getAllModuleInfo = function (insId) {
        var _this = this;
        var url = '';
        if (insId != undefined) {
            //编辑
            url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfos + '&instanceID=' + insId;
        }
        else {
            //新建
            url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfos;
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data.code == '000000') {
                _this.allInfo = data.data;
                //如果不点击后面tab页会不初始化组件就会丢数据，所以先存一次原数据
                var obj = {};
                for (var _i = 0, _a = data.data; _i < _a.length; _i++) {
                    var relaDatas = _a[_i];
                    obj[relaDatas.ralationshipID] = [];
                    for (var _b = 0, _c = relaDatas.instance; _b < _c.length; _b++) {
                        var insDatas = _c[_b];
                        if (insDatas.private_selected) {
                            obj[relaDatas.ralationshipID].push(insDatas.private_id);
                        }
                    }
                }
                _this.saveInsArr = obj;
            }
        });
    };
    //新建模型CI
    CmdbModuleComponent.prototype.newModalInstance = function () {
        this.getAllModuleInfo();
        this.title = '新建';
        this.insFlag = '0';
        this.saveInsArr = {};
        this.editModuleIns = {};
        this.newModInsFlag = 1;
        this.validInsFlag = '';
        this.ind = 0;
        this.getAllRelaGroup(this.tabInfos);
        this.selTableInfo = {};
        this.allTh = {};
        this.insOrder = [];
        this.selOptions = {};
        this.selRef = {};
        this.doFlag = Math.random();
    };
    //保存新建模型CI
    CmdbModuleComponent.prototype.saveInstance = function (ind) {
        var _this = this;
        var curP = this.selectPage;
        for (var _i = 0, _a = this.relaData; _i < _a.length; _i++) {
            var rela = _a[_i];
            // 0 1v1  1 1vN  2 Nv1  3 NvN
            if (rela['limitCodition'] == 0 || rela['limitCodition'] == 2) {
                if (this.saveInsArr[rela['ralationshipID']] != undefined && this.saveInsArr[rela['ralationshipID']].length > 1) {
                    toastr["warning"]('该模型只能有一个CI与' + rela['ralationshipModule'] + '存在' + rela['ralationshipTypeName'] + '关系', "模型CI");
                    return false;
                }
            }
        }
        if (this.title == '新建') {
            Object.assign(this.editModuleIns, this.selRef, this.selOptions);
            //新建CI
            //发送请求保存新建的CI
            var url = 'instance/addInstance.do?moduleID=' + this.tabInfos;
            var params = 'instance=' + JSON.stringify(this.editModuleIns) + '&relationship=' + JSON.stringify(this.saveInsArr);
            this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                if (data['code'] == '000000') {
                    _this.relaIns = [];
                    swal("保存成功", "", "success");
                    _this.instanceChange.emit(Math.random());
                    $('#NewOrEditModalInstance').modal('hide');
                    _this.showDatas();
                    _this.selectPage = 1;
                    _this.getmoduleInstance();
                    _this.moduleInstance = [];
                }
                else {
                    swal("保存失败", data.message, "error");
                    return false;
                }
            });
        }
        else {
            //编辑CI
            Object.assign(this.editModuleIns, this.selRef, this.selOptions);
            // console.log(this.editModuleIns)
            var url = 'instance/modifyInstance.do?moduleID=' + this.tabInfos;
            var params = 'instance=' + JSON.stringify(this.editModuleIns) + '&relationship=' + JSON.stringify(this.saveInsArr);
            this.CmdbService.postDataByFullUrl(url, params).subscribe(function (data) {
                if (data['code'] == '000000') {
                    swal("保存成功", "", "success");
                    $('#NewOrEditModalInstance').modal('hide');
                    // this.instanceChange.emit(Math.random())
                    _this.showDatas();
                    _this.curPage = curP;
                    _this.getmoduleInstance();
                    // this.pageChange(curP)
                    _this.editModuleIns = {};
                }
                else {
                    swal("保存失败", data.message, "error");
                }
            });
        }
    };
    //编辑CI
    CmdbModuleComponent.prototype.editInstance = function (ins) {
        $('#NewOrEditModalInstance').modal('show');
        this.getAllModuleInfo(ins.ID);
        this.insFlag = '1';
        this.title = '编辑';
        this.saveInsArr = {};
        this.editModuleIns = {};
        this.newModInsFlag = 1;
        this.validInsFlag = '';
        this.ind = 0;
        this.getRelaGroupSel(this.tabInfos);
        this.selTableInfo = {};
        this.allTh = {};
        this.insOrder = [];
        this.selOptions = {};
        this.selRef = {};
        this.doFlag = Math.random();
        this.editModuleIns['instanceID'] = ins.ID;
        for (var i in this.data) {
            this.editModuleIns[this.data[i]['instanceColumnName']] = ins[this.data[i]['attributesName']];
            if (this.data[i]['attributesType'] == 'OPTION') {
                this.selOptions[this.data[i]['instanceColumnName']] = ins[this.data[i]['attributesName']];
            }
            else if (this.data[i]['attributesType'] == 'REFERENCE') {
                // this.selRef[this.data[i]['instanceColumnName']] = ins[this.data[i]['attributesName']]
                for (var _i = 0, _a = this.insRefData[this.data[i]['instanceColumnName']]; _i < _a.length; _i++) {
                    var obj = _a[_i];
                    if (ins[this.data[i]['attributesName']] == obj.Name) {
                        this.selRef[this.data[i]['instanceColumnName']] = obj.ID;
                    }
                }
            }
        }
        // this.selOptions[ins.instanceColumnName] = this.editModuleIns[ins.instanceColumnName]
        console.log(this.editModuleIns);
    };
    //删除CI
    CmdbModuleComponent.prototype.delInstance = function () {
        var curP = this.selectPage;
        var curThis = this;
        swal({
            title: '确定删除此CI吗？',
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
                var url = 'instance/deleteInstance.do?moduleID=' + curThis.tabInfos + '&instanceID=' + curThis.editModuleIns['instanceID'];
                curThis.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                    if (data['code'] == '000000') {
                        swal("删除CI成功", "", "success");
                        curThis.instanceChange.emit(Math.random());
                        $('#NewOrEditModalInstance').modal('hide');
                        if (curP == 1) {
                            curThis.curPage = 1;
                            curThis.pageChange(1);
                            curThis.selectPage = 1;
                            curThis.getmoduleInstance();
                        }
                        else if (curThis.moduleInstance.length == 1) {
                            curThis.curPage = curP - 1;
                            curThis.pageChange(curP - 1);
                            curThis.selectPage = curP - 1;
                            curThis.getmoduleInstance();
                        }
                        else {
                            curThis.pageChange(curP);
                            curThis.selectPage = curP;
                            curThis.getmoduleInstance();
                        }
                        curThis.showDatas();
                    }
                    else {
                        swal("删除失败", data.message, "error");
                        return false;
                    }
                });
            }
            else {
                return;
            }
        });
    };
    //CI验证
    CmdbModuleComponent.prototype.validateIns = function (param, val) {
        //验证数字
        if (param.attributesType == 'INTEGER') {
            ((/^[0-9]*$/.test(val)) || val == '') ? this.validInsFlag = '' : this.validInsFlag = param.attributesID;
        }
        else {
            //小数
            ((/^-?\d+\.\d+$/.test(val)) || (/^[0-9]*$/.test(val)) || val == '') ? this.validInsFlag = '' : this.validInsFlag = param.attributesID;
        }
    };
    //CI下拉菜单选择 key：instanceColumnName  value：选中value
    CmdbModuleComponent.prototype.changeOpt = function (row) {
        console.log(this.selOptions);
    };
    //CI引用选择 key：instanceColumnName  value：选中的ins id
    CmdbModuleComponent.prototype.changeRef = function (row) {
        console.log(this.selRef);
    };
    //获取CI信息 双击后调用
    CmdbModuleComponent.prototype.getSelIns = function (data) {
        //console.log(data)
        this.allTh = {};
        this.newModInsFlag = 1;
        this.insAttrData = data;
        this.getNextAttrData(data.private_ralationshipModuleID);
        this.getRelaGroupSel(data.private_ralationshipModuleID);
        var param = {
            ID: data.private_id,
            名称: data['名称'],
            moduleID: data.private_ralationshipModuleID,
            insAttrData: data
        };
        this.getInsInfo(param);
        this.insOrder.push(param);
        this.ind += 1;
    };
    //子发送来的双击row的id
    CmdbModuleComponent.prototype.clickInsInfo = function (data) {
        this.ind = 0;
        this.newModInsFlag = 1;
        var param = {
            ID: data.private_id,
            名称: data['名称'],
            moduleID: data.private_ralationshipModuleID,
            insAttrData: data
        };
        // this.getSelIns(data)
        this.insAttrData = data;
        this.getNextAttrData(data.private_ralationshipModuleID);
        $('#NewOrEditModalInstance').modal('hide');
        $('#relaDetail').modal('show');
        this.getInsInfo(param);
        this.getRelaGroupSel(data.private_ralationshipModuleID);
        this.insOrder.push(param);
        this.ind += 1;
    };
    //得到点进去的CI信息
    CmdbModuleComponent.prototype.getInsInfo = function (data) {
        console.log(data);
        this.selRowID = data.ID;
        this.selRowName = data['名称'];
        this.selModuleID = data.moduleID;
        this.getAttrData(this.selModuleID);
        console.log(this.selRowID);
        this.getAttrGroupSel();
        this.getInsRela(this.selModuleID, data.ID);
    };
    //获取CI关系
    CmdbModuleComponent.prototype.getInsRela = function (moduleID, insID) {
        var _this = this;
        var curThis = this;
        var url = 'instance/getRelationshipedInstance.do?moduleID=' + moduleID + '&instanceID=' + insID;
        curThis.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                curThis.InsRela = data['data'];
                for (var _i = 0, _a = curThis.InsRela; _i < _a.length; _i++) {
                    var arr = _a[_i];
                    if (arr['instance'].length > 0) {
                        var newArr = [];
                        for (var _b = 0, _c = arr['instance']; _b < _c.length; _b++) {
                            var insArr = _c[_b];
                            if (insArr['private_selected']) {
                                newArr.push(insArr);
                            }
                        }
                        _this.selTableInfo[arr['ralationshipID']] = newArr;
                        if (newArr.length > 0) {
                            var param2 = curThis.getAttrData(arr['ralationshipModuleID'], arr.ralationshipID);
                        }
                    }
                }
            }
            else {
            }
        });
    };
    //获取模型下数据 获取th
    CmdbModuleComponent.prototype.getAttrData = function (moduleID, relaID) {
        var _this = this;
        var url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.attrData = data['data'];
                if (relaID != undefined) {
                    var obj = {};
                    _this.allTh[relaID] = data['data'];
                }
            }
            else {
            }
        });
        // this.data = data['data'];
    };
    //获取点进去后模型下属性列表
    CmdbModuleComponent.prototype.getNextAttrData = function (moduleID) {
        var _this = this;
        var url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID;
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.nextAttrData = data['data'];
            }
            else {
            }
        });
        // this.data = data['data'];
    };
    //返回记住顺序
    CmdbModuleComponent.prototype.backIns = function () {
        if (this.ind < 0) {
            return;
        }
        //判断顺序变量长度 为0说明要展示当前模型下CI 不为0继续查非当前下模型CI
        if (this.ind == 1) {
            // this.getInsInfo(this.insOrder[this.ind - 1])
            // this.insOrder.splice(this.ind - 1, 1)
            this.getRelaGroupSel(this.tabInfos);
            $('#relaDetail').modal('hide');
            //回到最初的CI
            $('#NewOrEditModalInstance').modal('show');
            this.newModInsFlag = 1;
            this.ind = 0;
            this.insOrder = [];
        }
        else {
            this.ind = this.ind - 1;
            this.getInsInfo(this.insOrder[this.ind - 1]);
            this.selRowName = this.insOrder[this.ind - 1]['名称'];
            this.getNextAttrData(this.insOrder[this.ind - 1].moduleID);
            this.insAttrData = this.insOrder[this.ind - 1].insAttrData;
            this.getInsRela(this.insOrder[this.ind - 1].moduleID, this.insOrder[this.ind - 1].ID);
            this.getRelaGroupSel(this.insOrder[this.ind - 1]['moduleID']);
            this.insOrder.splice(this.ind, 1);
        }
    };
    // 不点返回，直接点右上角x，也需要清除记录
    CmdbModuleComponent.prototype.removeInsOrder = function () {
        this.ind = 0;
        this.insOrder = [];
    };
    //获取selTable选中数据
    CmdbModuleComponent.prototype.getRelaData = function (data) {
        console.log(data);
        if (data.data.length > 0) {
            this.saveInsArr[data.id] = [];
            for (var _i = 0, _a = data.data; _i < _a.length; _i++) {
                var obj = _a[_i];
                this.saveInsArr[data.id].push(obj.private_id);
            }
        }
        else {
            this.saveInsArr[data.id] = [];
        }
    };
    CmdbModuleComponent.prototype.editOptRow = function (value) {
        console.log(value);
    };
    return CmdbModuleComponent;
}());
__decorate([
    core_1.Output(),
    __metadata("design:type", Object)
], CmdbModuleComponent.prototype, "event", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbModuleComponent.prototype, "tabInfos", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Boolean)
], CmdbModuleComponent.prototype, "isRefresh", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], CmdbModuleComponent.prototype, "instanceChange", void 0);
CmdbModuleComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-module',
        templateUrl: '../view/cmdb-module.component.html',
        styleUrls: ['./style.css']
    }),
    __metadata("design:paramtypes", [router_1.Router, cmdb_service_service_1.CmdbService, router_1.ActivatedRoute])
], CmdbModuleComponent);
exports.CmdbModuleComponent = CmdbModuleComponent;
//# sourceMappingURL=cmdb-module.component.js.map