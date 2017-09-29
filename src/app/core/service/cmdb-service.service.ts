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

    constructor(private router: Router, private jsonp: Jsonp, private http: Http) { }

    //取得cookie中username
    getUserName() {
        let arrCookie = document.cookie.split("; ")
        for (let i in arrCookie) {
            let arr = arrCookie[i].split('=')
            if (arr[0] == 'userName') {
                return arr[1]
            }
        }
    }
    //取得cookie中session
    getSessionID() {
        let arrCookie = document.cookie.split("; ")
        for (let i in arrCookie) {
            let arr = arrCookie[i].split('=')
            if (arr[0] == 'sessionID') {
                return arr[1]
            }
        }
    }



    loginError(data: any) {
        // if (data.headers.get('code') != null) {
        //     if (data.headers.get('code') == '000107') {
        //         toastr["warning"]("登录已过期", "提示：");
        //         this.router.navigate(["/", "login"]);
        //     }
        // }
        return data.json();
    }
    getData(url: string): Observable<any> {
        return this.http
            .get(config.webServer + url + '')
            .map(response => this.loginError(response));
    }

    //登录方法
    getloginInfo(url: string): Observable<any> {
        return this.http
            .get(config.webServer + url + '')
            .map(response => response.json());
    }



    getHttpData(url: string): Observable<any> {
        return this.http.get(config.webServer + url).map(response => this.loginError(response)).catch(this.handleError);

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
    getDataByFullUrl(url: string): Observable<any> {
        var headers = new Headers()
        let session = this.getSessionID()
        headers.append("Cookie", 'JSESSIONID=' + session);
        return this.http
            // .get(config.mockServer + url + '')
            .get(config.webServer + url, { withCredentials: true })
            .map(response => this.loginError(response));
    }

    //下载文件
    getFileByFullUrl(url: string): Observable<any> {
        var headers = new Headers();
        // headers.append('Access-Control-Allow-Headers', 'Content-Type');
        // headers.append('Access-Control-Allow-Methods', 'GET');
        // headers.append('Access-Control-Allow-Origin', '*');
        let session = this.getSessionID()
        headers.append("Cookie", 'JSESSIONID=' + session);
        this.option = new RequestOptions({ headers: headers, responseType: 3, withCredentials: true });
        return this.http
            // .get(config.mockServer + url + '')
            .get(config.webServer + url, this.option)

    }

    /**
     * 传入全路径，发送post请求
     * @param url 
     * @param param 
     */
    postDataByFullUrl(url: string, params?: any): Observable<any> {
        var headers = new Headers();
        headers.append("Content-Type", "application/x-www-form-urlencoded");
        let session = this.getSessionID()
        headers.append("Cookie", 'JSESSIONID=' + session);
        return this.http.post((config.webServer + url), params, { headers: headers, withCredentials: true })
            .map(response => this.loginError(response));
    }

    //上传文件
    postFileByFullUrl(url: string, params: any): Observable<any> {
        var headers = new Headers();
        headers["Content-Type"] = undefined;
        let session = this.getSessionID()
        headers.append("Cookie", 'JSESSIONID=' + session);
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
// }