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
    function CmdbTopMenuComponent(router, service, renderer) {
        this.router = router;
        this.service = service;
        this.renderer = renderer;
        this.oldpassword = "";
        this.newpassword = "";
        this.new2password = "";
    }
    CmdbTopMenuComponent.prototype.ngOnInit = function () {
        this.userID = new Base64().decode(new cookie().getCookieValue("userID"));
        this.userName = new Base64().decode(new cookie().getCookieValue("userName"));
        this.trueName = new Base64().decode(new cookie().getCookieValue("trueName"));
        this.tokenID = new cookie().getCookieValue("tokenID");
        // if (this.userID == '' || this.userName == '') {
        //     this.outlogin(this);
        // }
    };
    CmdbTopMenuComponent.prototype.checkoutlog = function () {
        if (confirm('确定要退出系统吗？')) {
            this.outlogin();
        }
    };
    CmdbTopMenuComponent.prototype.outlogin = function () {
        var url = "auth/loginout";
        url += "?tokenid=" + this.tokenID;
        this.service.getData(url).subscribe(function (data) {
            if (data["code"] == "000000") {
            }
            else {
            }
        });
        new cookie().deleteCookie("userID", "/");
        new cookie().deleteCookie("userName", "/");
        new cookie().deleteCookie("trueName", "/");
        this.router.navigate(["/", "login"]);
    };
    CmdbTopMenuComponent.prototype.validationpassword = function () {
        if (this.oldpassword == '') {
            this.error = "原密码不能为空!";
            this.openAlert();
            document.getElementsByName("oldpassword")[0].focus();
            return false;
        }
        var reg = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,10}$/;
        if (this.newpassword.length < 6 || reg.test(this.newpassword) == false) {
            this.error = "新密码长度不能少于6位，为字母加数字!";
            this.openAlert();
            document.getElementsByName("newpassword")[0].focus();
            return false;
        }
        if (this.newpassword != this.new2password) {
            this.error = "确认密码不等于新密码!";
            this.openAlert();
            document.getElementsByName("new2password")[0].focus();
            return false;
        }
        return true;
    };
    CmdbTopMenuComponent.prototype.modifypassword = function () {
        if (this.validationpassword()) {
            this.closeAlert();
            var oldpass = new md5().hex_md5(this.oldpassword);
            var newpass = new md5().hex_md5(this.newpassword);
            var new2pass = new md5().hex_md5(this.new2password);
            var url = "/user/judgePassword.do";
            url += "?username=" + this.userName + "&password=" + oldpass;
        }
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
    __metadata("design:paramtypes", [router_1.Router, cmdb_service_service_1.CmdbService, core_1.Renderer])
], CmdbTopMenuComponent);
exports.CmdbTopMenuComponent = CmdbTopMenuComponent;
//# sourceMappingURL=cmdb-top-menu.component.js.map