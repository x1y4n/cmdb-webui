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
var CmdbService = (function () {
    function CmdbService(router, jsonp, http) {
        this.router = router;
        this.jsonp = jsonp;
        this.http = http;
    }
    CmdbService.prototype.loginError = function (data) {
        // if (data.headers.get('code') != null) {
        //     if (data.headers.get('code') == '000107') {
        //         toastr["warning"]("登录已过期", "提示：");
        //         this.router.navigate(["/", "login"]);
        //     }
        // }
        return data.json();
    };
    CmdbService.prototype.getData = function (url) {
        var _this = this;
        return this.http
            .get(config.webServer + url + '')
            .map(function (response) { return _this.loginError(response); });
    };
    //登录方法
    CmdbService.prototype.getloginInfo = function (url) {
        return this.http
            .get(config.webServer + url + '')
            .map(function (response) { return response.json(); });
    };
    CmdbService.prototype.getHttpData = function (url) {
        var _this = this;
        return this.http.get(config.webServer + url).map(function (response) { return _this.loginError(response); }).catch(this.handleError);
    };
    CmdbService.prototype.getMoniterconfigData = function (url) {
        var _this = this;
        return this.http.get(config.moniterServer + url).map(function (response) { return _this.loginError(response); }).catch(this.handleError);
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
    // getDataByFullUrl(url: string, appServer?: boolean): Observable<any> {
    //     return this.http
    //         .get(config.mockServer + url + '' + (appServer ? "&recvAddress=" + config.appServer : ''))
    //         .map(response => this.loginError(response));
    // }
    CmdbService.prototype.getDataByFullUrl = function (url) {
        var _this = this;
        return this.http
            .get(config.webServer + url)
            .map(function (response) { return _this.loginError(response); });
    };
    /**
     * 传入全路径，发送post请求
     * @param url
     * @param param
     */
    CmdbService.prototype.postDataByFullUrl = function (url, params) {
        var _this = this;
        var headers = new http_1.Headers();
        headers.append("Content-Type", "application/x-www-form-urlencoded");
        return this.http.post((config.webServer + url), params, { headers: headers })
            .map(function (response) { return _this.loginError(response); });
    };
    CmdbService.prototype.postHttpData = function (url, paramsJSON) {
        var params = new http_1.URLSearchParams();
        for (var param in paramsJSON) {
            params.append(param, paramsJSON[param]);
        }
        return this.http.post(encodeURI(config.webServer + url), params).map(function (response) { return response.json(); }).catch(this.handleError);
    };
    return CmdbService;
}());
CmdbService = __decorate([
    core_1.Injectable(),
    __metadata("design:paramtypes", [router_1.Router, http_1.Jsonp, http_1.Http])
], CmdbService);
exports.CmdbService = CmdbService;
//# sourceMappingURL=cmdb-service.service.js.map