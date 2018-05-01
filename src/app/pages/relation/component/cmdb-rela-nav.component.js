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
var cmdb_service_service_1 = require("../../../core/service/cmdb-service.service");
var router_1 = require("@angular/router");
var Observable_1 = require("rxjs/Observable");
var rela_service_service_1 = require("../rela-service.service");
var CmdbRelaNavComponent = (function () {
    function CmdbRelaNavComponent(router, RelaService, route, CmdbService) {
        this.router = router;
        this.RelaService = RelaService;
        this.route = route;
        this.CmdbService = CmdbService;
        //all关系数据
        this.allRela = [];
        //新建关系
        this.newRela = {};
        //选择的关系
        this.selectRela = {};
        // 修改的关系名字
        this.saveRelaName = '';
        //是否超级管理员
        this.isSuperAdmin = 'false';
    }
    CmdbRelaNavComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.isSuperAdmin = this.CmdbService.getIsAdmin();
        this.getAllRela();
        this.pageHeight = document.documentElement.clientHeight - 105;
        // 页面监听
        Observable_1.Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe(function (event) {
            // 这里处理页面变化时的操作
            // console.log('ddd' + document.documentElement.clientHeight );
            _this.pageHeight = document.documentElement.clientHeight - 105;
            // console.log(this.pageHeight);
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
        this.RelaService.getSaveRela().subscribe(function (data) {
            _this.saveRelaName = data;
            console.log('保存的关系' + data);
            _this.getAllRela();
        });
    };
    //获取所有关系类型
    CmdbRelaNavComponent.prototype.getAllRela = function () {
        var _this = this;
        var url = 'ralationship/getRalationshipTypeList.do';
        this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
            if (data['code'] == '000000') {
                _this.allRela = data['data'];
                if (_this.saveRelaName == '') {
                    _this.selectRela = _this.allRela[0];
                    _this.RelaService.setSelRela(_this.selectRela);
                }
                else {
                    for (var _i = 0, _a = _this.allRela; _i < _a.length; _i++) {
                        var rela = _a[_i];
                        if (rela.ralationshipTypeName == _this.saveRelaName) {
                            _this.selectRela = rela;
                            _this.RelaService.setSelRela(_this.selectRela);
                        }
                    }
                }
            }
        });
    };
    //删除关系
    CmdbRelaNavComponent.prototype.delRela = function (id) {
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
                var url = 'ralationship/deleteRalationshipType.do?';
                var param = 'ralationshipTypeID=' + id;
                curThis.CmdbService.postDataByFullUrl(url, param).subscribe(function (data) {
                    if (data['code'] == '000000') {
                        swal("删除成功", "", "success");
                        curThis.getAllRela();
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
    //新建关系
    CmdbRelaNavComponent.prototype.addRela = function () {
        this.RelaService.setSelRela('new');
        this.saveRelaName = '';
    };
    //选择的关系
    CmdbRelaNavComponent.prototype.selRela = function (rela) {
        this.selectRela = rela;
        this.RelaService.setSelRela(this.selectRela);
    };
    return CmdbRelaNavComponent;
}());
CmdbRelaNavComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-rela-nav',
        templateUrl: './../view/cmdb-rela-nav.component.html',
        styleUrls: ['./style.css']
    }),
    __metadata("design:paramtypes", [router_1.Router, rela_service_service_1.RelaService, router_1.ActivatedRoute, cmdb_service_service_1.CmdbService])
], CmdbRelaNavComponent);
exports.CmdbRelaNavComponent = CmdbRelaNavComponent;
//# sourceMappingURL=cmdb-rela-nav.component.js.map