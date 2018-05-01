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
var Subject_1 = require("rxjs/Subject");
var router_1 = require("@angular/router");
var CmdbService = (function () {
    function CmdbService(router, jsonp, http) {
        this.router = router;
        this.jsonp = jsonp;
        this.http = http;
        //修改后的用户名
        this.changeUsername = '';
        //发布nav收缩 相应组件订阅 延迟被发布
        this.navSubject = new Subject_1.Subject();
        this.navObservable = this.navSubject.asObservable();
        //发布当前用户信息 相应组建订阅
        this.changeUserSubject = new Subject_1.Subject();
        this.changeUserObservable = this.changeUserSubject.asObservable();
    }
    CmdbService.prototype.setSize = function (size) {
        this.navSubject.next(size);
    };
    CmdbService.prototype.getSize = function () {
        return this.navObservable;
    };
    CmdbService.prototype.setUser = function (user) {
        this.changeUsername = user;
        this.changeUserSubject.next(user);
    };
    CmdbService.prototype.getUser = function () {
        return this.changeUserObservable;
    };
    CmdbService.prototype.getUserName = function () {
        var arrCookie = document.cookie.split("; ");
        for (var i in arrCookie) {
            var arr = arrCookie[i].split('=');
            if (arr[0] == 'userName') {
                return arr[1];
            }
        }
    };
    CmdbService.prototype.getUserPassword = function () {
        var arrCookie = document.cookie.split("; ");
        for (var i in arrCookie) {
            var arr = arrCookie[i].split('=');
            if (arr[0] == 'password') {
                return arr[1];
            }
        }
    };
    CmdbService.prototype.getUserImg = function () {
        var arrCookie = document.cookie.split("; ");
        for (var i in arrCookie) {
            var arr = arrCookie[i].split('=');
            if (arr[0] == 'img') {
                return arr[1];
            }
        }
    };
    CmdbService.prototype.getUserTrueName = function () {
        var arrCookie = document.cookie.split("; ");
        for (var i in arrCookie) {
            var arr = arrCookie[i].split('=');
            if (arr[0] == 'trueName') {
                return arr[1];
            }
        }
    };
    CmdbService.prototype.getUserID = function () {
        var arrCookie = document.cookie.split("; ");
        for (var i in arrCookie) {
            var arr = arrCookie[i].split('=');
            if (arr[0] == 'userID') {
                return arr[1];
            }
        }
    };
    CmdbService.prototype.getIsAdmin = function () {
        var arrCookie = document.cookie.split("; ");
        for (var i in arrCookie) {
            var arr = arrCookie[i].split('=');
            if (arr[0] == 'isAdmin') {
                return arr[1];
            }
        }
    };
    //登陆过期跳转
    CmdbService.prototype.loginError = function (data) {
        if (data._body == '{"code":"000110","data":null,"message":"会话已失效，请重新登陆！"}') {
            $('.modal-backdrop').remove();
            if (document.querySelector(".ui-loading")) {
                $(".ui-loading").remove();
            }
            swal("登陆过期", "请重新登录", "error");
            this.router.navigate(["/", "login"]);
            toastr.clear([toastr]);
            $('.modal-backdrop').style.display = 'none';
            return false;
        }
        return data.json();
    };
    //登出时调用
    CmdbService.prototype.getData = function (url) {
        var _this = this;
        var headers = new http_1.Headers();
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        return this.http
            .get(config.webServer + url + '', { headers: headers, withCredentials: true })
            .map(function (response) { return _this.loginError(response); });
    };
    //登录方法
    CmdbService.prototype.getloginInfo = function (url) {
        var _this = this;
        var headers = new http_1.Headers();
        return this.http
            .get(config.webServer + url, { headers: headers, withCredentials: true })
            .map(function (response) { return _this.loginError(response); })
            .catch(this.handleError);
    };
    CmdbService.prototype.getHttpData = function (url) {
        var _this = this;
        var headers = new http_1.Headers();
        return this.http.get(config.webServer + url, { headers: headers, withCredentials: true }).map(function (response) { return _this.loginError(response); }).catch(this.handleError);
    };
    CmdbService.prototype.handleError = function (error) {
        console.error('An error occurred', error);
        return Promise.reject(error.message || error);
    };
    /**
     * 传入全路径，进行接口访问
     * @param url
     * @param appServer
     */
    // getDataByFullUrl(url: string): Observable<any> {
    //     this.getSessionID().then(function (data) {
    //         this.session = data
    //         var headers = new Headers()
    //         // this.session = this.getSessionID()
    //         headers.append("Cookie", 'JSESSIONID=' + this.session);
    //     })
    //     return this.http
    //         // .get(config.mockServer + url + '')
    //         .get(config.webServer + url, { withCredentials: true })
    //         .map(response => this.loginError(response));
    // }
    CmdbService.prototype.getDataByFullUrl = function (url) {
        var _this = this;
        var headers = new http_1.Headers();
        // this.session = this.getSessionID()
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        return this.http
            .get(config.webServer + encodeURI(url), { headers: headers, withCredentials: true })
            .map(function (response) { return _this.loginError(response); })
            .catch(this.handleError);
    };
    //下载文件
    CmdbService.prototype.getFileByFullUrl = function (url) {
        var _this = this;
        var headers = new http_1.Headers();
        // headers.append('Content-Type', 'application/vnd.ms-excel;charset=utf-8');
        // headers.append("Content-Type", "application/x-www-form-urlencoded");
        this.option = new http_1.RequestOptions({ headers: headers, responseType: 3, withCredentials: true });
        return this.http
            .get(config.webServer + url, this.option)
            .map(function (res) { return _this.loginError(res); })
            .catch(this.handleError);
    };
    /**
     * 传入全路径，发送post请求
     * @param url
     * @param param
     */
    CmdbService.prototype.postDataByFullUrl = function (url, params) {
        // this.getSessionID()
        var _this = this;
        var headers = new http_1.Headers();
        headers.append("Content-Type", "application/x-www-form-urlencoded");
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        return this.http.post((config.webServer + encodeURI(url)), encodeURI(params), { headers: headers, withCredentials: true })
            .map(function (response) { return _this.loginError(response); })
            .catch(this.handleError);
    };
    //上传文件
    CmdbService.prototype.postFileByFullUrl = function (url, params) {
        var _this = this;
        var headers = new http_1.Headers();
        headers["Content-Type"] = undefined;
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        this.option = new http_1.RequestOptions({ headers: headers, withCredentials: true });
        return this.http.post((config.webServer + url), params, this.option)
            .map(function (response) { return _this.loginError(response); })
            .catch(this.handleError);
    };
    //     postHttpData(url: string, paramsJSON: any): Observable<any> {
    //         let params: URLSearchParams = new URLSearchParams();
    //         for (let param in paramsJSON) {
    //             params.append(param, paramsJSON[param]);
    //         }
    //         return this.http.post(encodeURI(config.webServer + url), params).map(response => response.json()).catch(this.handleError);
    //     }
    CmdbService.prototype.getAutoFindList = function () {
        var list = { "code": "000000", "data": [{ "changeJson": "[{\"attributeName\":\"名称\",\"originValue\":\"minion160\",\"attributeColumnName\":\"Name\",\"autoFindValue\":\"zorkdata-160\"},{\"attributeName\":\"CPU\",\"originValue\":\"\",\"attributeColumnName\":\"CPU_369\",\"autoFindValue\":\"Intel(R) Xeon(R) CPU E5-2683 v3 @ 2.00GHz\"},{\"attributeName\":\"CPU数量核数\",\"originValue\":\"\",\"attributeColumnName\":\"CPUSHULIANGHESHU_370\",\"autoFindValue\":\"1*2\"},{\"attributeName\":\"内存\",\"originValue\":\"\",\"attributeColumnName\":\"NEICUN_371\",\"autoFindValue\":\"4GB\"},{\"attributeName\":\"本地磁盘\",\"originValue\":\"\",\"attributeColumnName\":\"BENDICIPAN_372\",\"autoFindValue\":\"59GB\"}]", "ciCode": "ZJ0000271866", "description": "", "findInstanceID": 55, "findName": "采集主机信息", "id": 3, "instanceName": "minion160", "instanceTableName": "MD_45_83_ZHUJI", "maintainGroupID": 11, "moduleID": 83, "moduleInstanceID": 41938, "moduleName": "主机", "status": "待确认", "time": "2018-04-10 12:23:57" }, { "changeJson": "[{\"attributeName\":\"CPU\",\"originValue\":\"\",\"attributeColumnName\":\"CPU_369\",\"autoFindValue\":\"Intel(R) Xeon(R) CPU E5-2683 v3 @ 2.00GHz\"},{\"attributeName\":\"CPU数量核数\",\"originValue\":\"\",\"attributeColumnName\":\"CPUSHULIANGHESHU_370\",\"autoFindValue\":\"1*2\"},{\"attributeName\":\"内存\",\"originValue\":\"\",\"attributeColumnName\":\"NEICUN_371\",\"autoFindValue\":\"4GB\"},{\"attributeName\":\"本地磁盘\",\"originValue\":\"\",\"attributeColumnName\":\"BENDICIPAN_372\",\"autoFindValue\":\"35GB\"}]", "ciCode": "ZJ0000271865", "description": "", "findInstanceID": 55, "findName": "采集主机信息", "id": 2, "instanceName": "zorkdata-157", "instanceTableName": "MD_45_83_ZHUJI", "maintainGroupID": 11, "moduleID": 83, "moduleInstanceID": 41937, "moduleName": "主机", "status": "待确认", "time": "2018-04-10 12:23:57" }, { "changeJson": "[{\"attributeName\":\"CPU\",\"originValue\":\"\",\"attributeColumnName\":\"CPU_369\",\"autoFindValue\":\"Genuine Intel(R) CPU @ 2.20GHz\"},{\"attributeName\":\"CPU数量核数\",\"originValue\":\"\",\"attributeColumnName\":\"CPUSHULIANGHESHU_370\",\"autoFindValue\":\"1*4\"},{\"attributeName\":\"内存\",\"originValue\":\"\",\"attributeColumnName\":\"NEICUN_371\",\"autoFindValue\":\"8GB\"},{\"attributeName\":\"本地磁盘\",\"originValue\":\"\",\"attributeColumnName\":\"BENDICIPAN_372\",\"autoFindValue\":\"28GB\"}]", "ciCode": "ZJ0000271862", "description": "", "findInstanceID": 55, "findName": "采集主机信息", "id": 1, "instanceName": "zorkdata-4", "instanceTableName": "MD_45_83_ZHUJI", "maintainGroupID": 11, "moduleID": 83, "moduleInstanceID": 41934, "moduleName": "主机", "status": "待确认", "time": "2018-04-10 12:23:56" }], "message": "" };
        return list;
    };
    return CmdbService;
}());
CmdbService = __decorate([
    core_1.Injectable(),
    __metadata("design:paramtypes", [router_1.Router, http_1.Jsonp, http_1.Http])
], CmdbService);
exports.CmdbService = CmdbService;
//# sourceMappingURL=cmdb-service.service.js.map