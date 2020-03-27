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
var CmdbLoginComponent = (function () {
    function CmdbLoginComponent(service, router, renderer) {
        this.service = service;
        this.router = router;
        this.renderer = renderer;
        this.username = "";
        this.password = "";
        this.remember = false;
        this.ishide = "";
        //当前url
        this.curUrl = '';
        //是否超级管理员 0不是
        this.isSuperAdmin = 0;
        this.login = new core_1.EventEmitter();
    }
    CmdbLoginComponent.prototype.ngOnInit = function () {
        //显示上次的登录信息
        this.remember = false; //new cookie().getCookieValue("remember") == '' ? false : new cookie().getCookieValue("remember");
        this.username = new Base64().decode(new cookie().getCookieValue("loginuser"));
        this.password = new Base64().decode(new cookie().getCookieValue("loginpass"));
        this.curUrl = window.location.href;
    };
    CmdbLoginComponent.prototype.onkey = function (event) {
        if (event.keyCode == 13) {
            this.validationlogin();
        }
    };
    CmdbLoginComponent.prototype.validationlogin = function () {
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
    CmdbLoginComponent.prototype.setlogin = function () {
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
        url += "?username=" + this.username + "&password=" + new md5().hex_md5(this.password) + '&loginUrl=' + this.curUrl;
        this.service.getloginInfo(url).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.data = data["data"];
                // new cookie().setCookie("roles", this.data["roles"], 30, "/");
                new cookie().setCookie("userID", _this.data["id"], 30, "/");
                new cookie().setCookie("userName", _this.data["loginname"], 30, "/");
                new cookie().setCookie("password", _this.data["password"], 30, "/");
                new cookie().setCookie("img", _this.data["imagePath"], 30, "/");
                new cookie().setCookie("trueName", _this.data["username"], 30, "/");
                //获取是否为管理员身份 存进cookies                
                var url_1 = 'maintainGroup/checkAdmin.do';
                _this.service.getDataByFullUrl(url_1).subscribe(function (data) {
                    if (data.code == '000000') {
                        new cookie().setCookie("isAdmin", data.data["isAdmin"], 30, "/");
                        //跳转 超级管理员到首页 其他人到维护
                        if (data.data["isAdmin"]) {
                            var link = ['/main/front-page'];
                            _this.router.navigate(link);
                        }
                        else {
                            var link = ['/main/maintain'];
                            _this.router.navigate(link);
                        }
                    }
                });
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
    CmdbLoginComponent.prototype.closeAlert = function () {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "none");
    };
    CmdbLoginComponent.prototype.openAlert = function () {
        var alertInfo = document.getElementsByClassName("alert alert-danger");
        this.renderer.setElementStyle(alertInfo[0], "display", "");
    };
    //密码长度校验
    CmdbLoginComponent.prototype.checkPassword = function () {
        var password = document.getElementsByName("password");
        if (this.password.length < 6) {
            this.renderer.setElementStyle(password[0], "background-color", "#FFDAB9");
            this.error = "密码长度应大于6位";
            this.openAlert();
        }
        else {
            this.renderer.setElementStyle(password[0], "background-color", "");
            this.closeAlert();
        }
    };
    return CmdbLoginComponent;
}());
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], CmdbLoginComponent.prototype, "login", void 0);
CmdbLoginComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-login',
        templateUrl: './../view/cmdb-login.component.html',
        host: { '(document:keyup)': 'onkey($event)' },
        styles: ["\n  .toothbg{width: 370px;\n      height: 400px;\n      background: #ffffff;\n      background-image: -webkit-gradient(linear, 50% 0, 0 100%, from(transparent), color-stop(.5, transparent), color-stop(.5, #0385d8), to(#0385d8)),\n      -webkit-gradient(linear, 50% 0, 100% 100%, from(transparent), color-stop(.5, transparent), color-stop(.5, #0385d8), to(#0385d8));\n      background-size: 30px 15px;\n      background-repeat: repeat-x;\n      background-position: 0 100%;                   \n}\n.log-input{\n    display: inline-block;\n    border: none;\n    width: 220px;\n    height: 40px;\n    font-size:large;\n    text-indent:10px\n\n}\n.log-input:focus{\n  border:none\n}\n.log-span{\n    font-size: 21px;\n    color: gray;\n    font-weight: 600;\n    text-indent: 16px;\n    display: inline-block;\n    width:84px\n}\n.log-border:focus{\n    outline: none\n}\n"]
    }),
    __metadata("design:paramtypes", [cmdb_service_service_1.CmdbService, router_1.Router, core_1.Renderer])
], CmdbLoginComponent);
exports.CmdbLoginComponent = CmdbLoginComponent;
//# sourceMappingURL=cmdb-login.component.js.map