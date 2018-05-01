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
var CmdbTopMenuComponent = (function () {
    function CmdbTopMenuComponent(router, CmdbService, route, renderer) {
        this.router = router;
        this.CmdbService = CmdbService;
        this.route = route;
        this.renderer = renderer;
        this.oldpassword = '';
        this.newpassword = '';
        this.new2password = '';
        this.error = '';
        //收缩flag 1显示 2收缩
        this.flag = 1;
    }
    CmdbTopMenuComponent.prototype.ngOnInit = function () {
        var _this = this;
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
        this.userName = this.CmdbService.getUserName(); //loginname
        this.userPassword = this.CmdbService.getUserPassword();
        this.userImg = config.webServer + this.CmdbService.getUserImg();
        this.userTrueName = this.CmdbService.getUserTrueName(); //username
        this.userID = this.CmdbService.getUserID();
        this.CmdbService.getSize().subscribe(function (size) {
            _this.flag == 1 ? _this.flag = 2 : _this.flag = 1;
        });
        this.CmdbService.getUser().subscribe(function (user) {
            _this.userName = _this.CmdbService.getUserName();
            _this.userImg = config.webServer + _this.CmdbService.getUserImg();
        });
    };
    //登出
    CmdbTopMenuComponent.prototype.checkoutlog = function () {
        var curThis = this;
        swal({
            title: '确定要退出系统吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: true,
            closeOnCancel: true
        }, function (isConfirm) {
            if (isConfirm) {
                curThis.outlogin();
            }
            else {
                return;
            }
        });
    };
    CmdbTopMenuComponent.prototype.outlogin = function () {
        var url = "user/logout.do";
        this.CmdbService.getData(url).subscribe(function (data) {
            if (data["code"] == "000000") {
            }
            else {
            }
        });
        new cookie().deleteCookie("userID", "/");
        new cookie().deleteCookie("userName", "/");
        new cookie().deleteCookie("trueName", "/");
        new cookie().deleteCookie("sessionID", "/");
        new cookie().deleteCookie("password", "/");
        new cookie().deleteCookie("img", "/");
        new cookie().deleteCookie("isAdmin", "/");
        this.router.navigate(["/", "login"]);
    };
    // confirm(title: string, text: string, type: string = 'info', showCancelButton: boolean, afterConfirm?: any, params?: any, closeOnConfirm?: any, closeOnCancel?: any, confirmButtonClass: string = 'btn-danger') {
    //     swal({
    //         title: title,
    //         text: text,
    //         type: type,
    //         allowOutsideClick: false,
    //         showConfirmButton: true,
    //         showCancelButton: showCancelButton,
    //         confirmButtonClass: confirmButtonClass,
    //         cancelButtonClass: '',
    //         confirmButtonText: '确认',
    //         cancelButtonText: '取消',
    //         closeOnConfirm: closeOnConfirm,
    //         closeOnCancel: closeOnCancel
    //     }, (isConfirm: boolean) => {
    //         if (isConfirm && showCancelButton) {
    //             setTimeout(() => {
    //                 afterConfirm(params);
    //             }, 200)
    //         }
    //     })
    // }
    //验证密码
    CmdbTopMenuComponent.prototype.validationpassword = function () {
        if (this.oldpassword == '') {
            this.error = "请填写原密码";
            this.openAlert();
            document.getElementsByName("oldpassword")[0].focus();
            return false;
        }
        else {
            var oldpass = new md5().hex_md5(this.oldpassword);
            if (oldpass != this.userPassword) {
                this.error = "原密码不正确";
                this.openAlert();
                document.getElementsByName("oldpassword")[0].focus();
                return false;
            }
        }
        // let reg = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,10}$/
        if (this.newpassword.length < 6) {
            this.error = "新密码长度不能少于6位";
            this.openAlert();
            document.getElementsByName("newpassword")[0].focus();
            return false;
        }
        if (this.newpassword != this.new2password) {
            this.error = "两次密码不一致";
            this.openAlert();
            document.getElementsByName("new2password")[0].focus();
            return false;
        }
        return true;
    };
    //修改密码
    CmdbTopMenuComponent.prototype.modifypassword = function () {
        var _this = this;
        if (this.validationpassword()) {
            this.closeAlert();
            var newpass = new md5().hex_md5(this.newpassword);
            var userInfo = { "loginname": this.userName, "username": this.userTrueName, "password": newpass, "id": this.userID };
            var url = "user/modifyUser.do?";
            var param = 'userInfo=' + JSON.stringify(userInfo);
            this.CmdbService.postDataByFullUrl(url, param).subscribe(function (data) {
                if (data.code == '000000') {
                    swal("密码修改成功", "请重新登录", "success");
                    $("#responsive1").modal("hide");
                    _this.router.navigate(["/", "login"]);
                }
                else {
                    swal("密码修改失败", data.message, "error");
                }
            });
        }
    };
    CmdbTopMenuComponent.prototype.changePass = function () {
        this.oldpassword = '';
        this.newpassword = '';
        this.new2password = '';
    };
    CmdbTopMenuComponent.prototype.closeAlert = function () {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "none");
    };
    CmdbTopMenuComponent.prototype.openAlert = function () {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "");
    };
    return CmdbTopMenuComponent;
}());
CmdbTopMenuComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-top-menu',
        templateUrl: './../view/cmdb-top-menu.component.html'
    }),
    __metadata("design:paramtypes", [router_1.Router, cmdb_service_service_1.CmdbService, router_1.ActivatedRoute, core_1.Renderer])
], CmdbTopMenuComponent);
exports.CmdbTopMenuComponent = CmdbTopMenuComponent;
//# sourceMappingURL=cmdb-top-menu.component.js.map