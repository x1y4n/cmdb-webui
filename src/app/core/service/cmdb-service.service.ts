import { Injectable } from '@angular/core';
import { Jsonp, Http, Headers, URLSearchParams, ResponseContentType, RequestOptions } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import { ActivatedRoute, Router } from '@angular/router';
declare var config: any;
declare let toastr: any;
declare let cookie: any;
@Injectable()

export class CmdbService {

    option: any

    session: string

    constructor(private router: Router, private jsonp: Jsonp, private http: Http) {


    }


    getUserName() {
        let arrCookie = document.cookie.split("; ")
        for (let i in arrCookie) {
            let arr = arrCookie[i].split('=')
            if (arr[0] == 'userName') {
                return arr[1]
            }
        }
    }

    // //取得cookie中session
    // getSessionID() {
    //     // return new Promise(function (resolve, reject) {
    //     let arrCookie = document.cookie.split("; ")
    //     for (let i in arrCookie) {
    //         let arr = arrCookie[i].split('=')
    //         if (arr[0] == 'sessionID') {
    //             return this.session = arr[1]
    //             // resolve(arr[1])
    //         }
    //     }
    //     // })
    // }


    loginError(data: any) {
        // if (data.headers.get('code') != null) {
        //     if (data.headers.get('code') == '000107') {
        //         toastr["warning"]("登录已过期", "提示：");
        //         this.router.navigate(["/", "login"]);
        //     }
        // }
        return data.json();
    }

    //登出时调用
    getData(url: string): Observable<any> {
        var headers = new Headers()
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        return this.http
            .get(config.webServer + url + '', { headers: headers, withCredentials: true })
            .map(response => this.loginError(response));
    }

    //登录方法
    getloginInfo(url: string): Observable<any> {
        var headers = new Headers();
        return this.http
            .get(config.webServer + url, { headers: headers, withCredentials: true })
            .map(response => response.json());
    }



    getHttpData(url: string): Observable<any> {
        var headers = new Headers();
        return this.http.get(config.webServer + url, { headers: headers, withCredentials: true }).map(response => this.loginError(response)).catch(this.handleError);

    }


    private handleError(error: any): Promise<any> {
        console.error('An error occurred', error);
        return Promise.reject(error.message || error);
    }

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
    getDataByFullUrl(url: string): Observable<any> {

        var headers = new Headers()
        // this.session = this.getSessionID()
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        return this.http
            // .get(config.mockServer + url + '')
            .get(config.webServer + url,  { headers: headers, withCredentials: true })
            .map(response => this.loginError(response));
    }

    //下载文件
    getFileByFullUrl(url: string): Observable<any> {
        var headers = new Headers();
        // headers.append('Content-Type', 'application/vnd.ms-excel;charset=utf-8');
        // headers.append("Content-Type", "application/x-www-form-urlencoded");
        this.option = new RequestOptions({ headers: headers, responseType: 3 });
        return this.http
            // .get(config.mockServer + url + '')
            .get(config.webServer + url, this.option)
            .map(res => res.json())
            .catch(this.handleError);
    }

    /**
     * 传入全路径，发送post请求
     * @param url 
     * @param param 
     */
    postDataByFullUrl(url: string, params?: any): Observable<any> {
        // this.getSessionID()

        var headers = new Headers();
        headers.append("Content-Type", "application/x-www-form-urlencoded");
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        return this.http.post((config.webServer + url), params, { headers: headers, withCredentials: true })
            .map(response => this.loginError(response));
    }

    //上传文件
    postFileByFullUrl(url: string, params: any): Observable<any> {
        var headers = new Headers();
        headers["Content-Type"] = undefined;
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        this.option = new RequestOptions({ headers: headers, withCredentials: true });
        return this.http.post((config.webServer + url), params, this.option)
            .map(response => this.loginError(response));
    }


    //     postHttpData(url: string, paramsJSON: any): Observable<any> {
    //         let params: URLSearchParams = new URLSearchParams();
    //         for (let param in paramsJSON) {
    //             params.append(param, paramsJSON[param]);
    //         }
    //         return this.http.post(encodeURI(config.webServer + url), params).map(response => response.json()).catch(this.handleError);
    //     }
}            .map(response => this.loginError(response));
    }

    //下载文件
    getFileByFullUrl(url: string): Observable<any> {
        var headers = new Headers();
        // headers.append('Content-Type', 'application/vnd.ms-excel;charset=utf-8');
        // headers.append("Content-Type", "application/x-www-form-urlencoded");
        this.option = new RequestOptions({ headers: headers, responseType: 3 });
        return this.http
            // .get(config.mockServer + url + '')
            .get(config.webServer + url, this.option)
            .map(res => res.json())
            .catch(this.handleError);
    }

    /**
     * 传入全路径，发送post请求
     * @param url 
     * @param param 
     */
    postDataByFullUrl(url: string, params?: any): Observable<any> {
        // this.getSessionID()

        var headers = new Headers();
        headers.append("Content-Type", "application/x-www-form-urlencoded");
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        return this.http.post((config.webServer + url), params, { headers: headers, withCredentials: true })
            .map(response => this.loginError(response));
    }

    //上传文件
    postFileByFullUrl(url: string, params: any): Observable<any> {
        var headers = new Headers();
        headers["Content-Type"] = undefined;
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        this.option = new RequestOptions({ headers: headers, withCredentials: true });
        return this.http.post((config.webServer + url), params, this.option)
            .map(response => this.loginError(response));
    }


    //     postHttpData(url: string, paramsJSON: any): Observable<any> {
    //         let params: URLSearchParams = new URLSearchParams();
    //         for (let param in paramsJSON) {
    //             params.append(param, paramsJSON[param]);
    //         }
    //         return this.http.post(encodeURI(config.webServer + url), params).map(response => response.json()).catch(this.handleError);
    //     }
}