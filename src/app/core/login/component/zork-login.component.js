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
var ZorkLoginComponent = (function () {
    function ZorkLoginComponent(service, router, renderer) {
        this.service = service;
        this.router = router;
        this.renderer = renderer;
        this.username = "";
        this.password = "";
        this.remember = false;
        this.ishide = "";
        this.login = new core_1.EventEmitter();
    }
    ZorkLoginComponent.prototype.ngOnInit = function () {
        //显示上次的登陆信息
        this.remember = false; //new cookie().getCookieValue("remember") == '' ? false : new cookie().getCookieValue("remember");
        this.username = new Base64().decode(new cookie().getCookieValue("loginuser"));
        this.password = new Base64().decode(new cookie().getCookieValue("loginpass"));
    };
    ZorkLoginComponent.prototype.onkey = function (event) {
        if (event.keyCode == 13) {
            this.validationlogin();
        }
    };
    ZorkLoginComponent.prototype.validationlogin = function () {
        if (this.username == '') {
            this.error = "请输入用户名.";
            this.openAlert();
            document.getElementsByName("username")[0].focus();
            return false;
        }
        if (this.password == '') {
            this.error = "请输入密码.";
            this.openAlert();
            document.getElementsByName("password")[0].focus();
            return false;
        }
        if (this.username.length > 0 && this.password.length > 0) {
            this.setlogin();
        }
    };
    ZorkLoginComponent.prototype.setlogin = function () {
        var _this = this;
        if (this.remember == true || this.remember == "true") {
            new cookie().setCookie("loginuser", new Base64().encode(this.username), (7 * 24) * 60, "/");
            new cookie().setCookie("loginpass", new Base64().encode(this.password), (7 * 24) * 60, "/");
            new cookie().setCookie("remember", this.remember, (7 * 24) * 60, "/");
        }
        else {
            new cookie().deleteCookie("loginuser", "/");
            new cookie().deleteCookie("loginpass", "/");
            new cookie().deleteCookie("remember", "/");
        }
        var url = "user/login.do";
        url += "?username=" + this.username + "&password=" + new md5().hex_md5(this.password);
        this.service.getloginInfo(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.data = data["data"];
                new cookie().setCookie("roles", _this.data["roles"], 30, "/");
                new cookie().setCookie("userID", new Base64().encode((String)(_this.data["id"])), 30, "/");
                new cookie().setCookie("userName", new Base64().encode(_this.data["loginname"]), 30, "/");
                new cookie().setCookie("trueName", new Base64().encode(_this.data["username"]), 30, "/");
                //向routing 路由配置中/index传参UserID，并跳转
                var link = ['/main', _this.data["id"]];
                _this.router.navigate(link);
            }
            else {
                _this.error = data["message"];
                _this.openAlert();
            }
        });
        //为不在内网情况也能进入主菜单页面，暂时启用
        //************************************************************************** */
        // this.user = { "userID": "userID", "userName": "userName", "trueName": "trueName" }; 33
        // console.log(this.user["userID"] + "--" + this.user["userName"] + "--" + this.user["trueName"]);
        // new cookie().setCookie("userID", new Base64().encode("" + this.user["userID"]), 30, "/");
        // new cookie().setCookie("userName", new Base64().encode(this.user["userName"]), 30, "/");
        // new cookie().setCookie("trueName", new Base64().encode(this.user["trueName"]), 30, "/");
        // //向routing 路由配置中/index传参UserID，并跳转
        // let link = ['/main', this.user["userID"]];
        // this.router.navigate(link);
        //************************************************************************** */
        //为不在内网情况也能进入主菜单页面，暂时启用
    };
    ZorkLoginComponent.prototype.getUrl = function () {
        return config.bizpcServer;
    };
    ZorkLoginComponent.prototype.closeAlert = function () {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "none");
    };
    ZorkLoginComponent.prototype.openAlert = function () {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "");
    };
    return ZorkLoginComponent;
}());
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], ZorkLoginComponent.prototype, "login", void 0);
ZorkLoginComponent = __decorate([
    core_1.Component({
        selector: 'zork-login',
        templateUrl: './../view/zork-login.component.html',
        host: { '(document:keyup)': 'onkey($event)' },
    }),
    __metadata("design:paramtypes", [cmdb_service_service_1.CmdbService, router_1.Router, core_1.Renderer])
], ZorkLoginComponent);
exports.ZorkLoginComponent = ZorkLoginComponent;
//# sourceMappingURL=zork-login.component.js.map