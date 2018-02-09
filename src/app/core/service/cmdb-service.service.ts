import { Injectable } from '@angular/core';
import { Jsonp, Http, Headers, URLSearchParams, ResponseContentType, RequestOptions } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import { Subject } from 'rxjs/Subject';
import { ActivatedRoute, Router } from '@angular/router';
declare var config: any;
declare let toastr: any;
declare let cookie: any;
declare var $: any;
declare var swal: any
@Injectable()

export class CmdbService {

    option: any

    session: string

    //修改后的用户名
    changeUsername: string = ''

    //发布nav收缩 相应组件订阅 延迟被发布
    private navSubject: Subject<string> = new Subject()
    private navObservable: Observable<string> = this.navSubject.asObservable()
    //发布nav收缩 相应组件订阅 立刻被发布
    private logoSubject: Subject<string> = new Subject()
    private logoObservable: Observable<string> = this.navSubject.asObservable()


    //发布当前用户信息 相应组建订阅
    private changeUserSubject: Subject<string> = new Subject()
    private changeUserObservable: Observable<string> = this.changeUserSubject.asObservable()

    constructor(private router: Router, private jsonp: Jsonp, private http: Http) {


    }


    setSize(size: string) {
        this.navSubject.next(size)
    }
    getSize() {
        return this.navObservable
    }

    setSizeInTime(size: string) {
        this.logoSubject.next(size)
    }
    getSizeInTime() {
        return this.logoObservable
    }

    setUser(user: string) {
        this.changeUsername = user
        this.changeUserSubject.next(user)
    }
    getUser() {
        return this.changeUserObservable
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
    getUserPassword() {
        let arrCookie = document.cookie.split("; ")
        for (let i in arrCookie) {
            let arr = arrCookie[i].split('=')
            if (arr[0] == 'password') {
                return arr[1]
            }
        }
    }
    getUserImg() {
        let arrCookie = document.cookie.split("; ")
        for (let i in arrCookie) {
            let arr = arrCookie[i].split('=')
            if (arr[0] == 'img') {
                return arr[1]
            }
        }
    }
    getUserTrueName() {
        let arrCookie = document.cookie.split("; ")
        for (let i in arrCookie) {
            let arr = arrCookie[i].split('=')
            if (arr[0] == 'trueName') {
                return arr[1]
            }
        }
    }
    getUserID() {
        let arrCookie = document.cookie.split("; ")
        for (let i in arrCookie) {
            let arr = arrCookie[i].split('=')
            if (arr[0] == 'userID') {
                return arr[1]
            }
        }
    }
    getIsAdmin() {
        let arrCookie = document.cookie.split("; ")
        for (let i in arrCookie) {
            let arr = arrCookie[i].split('=')
            if (arr[0] == 'isAdmin') {
                return arr[1]
            }
        }
    }


    //登陆过期跳转
    loginError(data: any) {
        if (data._body == '{"code":"000110","data":null,"message":"会话已失效，请重新登陆！"}') {
            swal("登陆过期", "请重新登录", "error")
            this.router.navigate(["/", "login"]);
            toastr.clear([toastr]);
            $('.modal-backdrop').remove();
            return false
        }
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
            .map(response => this.loginError(response))
            .catch(this.handleError);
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
            .get(config.webServer + encodeURI(url), { headers: headers, withCredentials: true })
            // .map(response=>{
            //     console.log(response)
            // })
            .map(response => this.loginError(response))
            .catch(this.handleError);
    }

    //下载文件
    getFileByFullUrl(url: string): Observable<any> {
        var headers = new Headers();
        // headers.append('Content-Type', 'application/vnd.ms-excel;charset=utf-8');
        // headers.append("Content-Type", "application/x-www-form-urlencoded");
        this.option = new RequestOptions({ headers: headers, responseType: 3, withCredentials: true });
        return this.http
            // .get(config.mockServer + url + '')
            .get(config.webServer + url, this.option)
            .map(res => this.loginError(res))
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
        return this.http.post((config.webServer + encodeURI(url)), encodeURI(params), { headers: headers, withCredentials: true })
            .map(response => this.loginError(response))
            .catch(this.handleError);
    }

    //上传文件
    postFileByFullUrl(url: string, params: any): Observable<any> {
        var headers = new Headers();
        headers["Content-Type"] = undefined;
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        this.option = new RequestOptions({ headers: headers, withCredentials: true });
        return this.http.post((config.webServer + url), params, this.option)
            .map(response => this.loginError(response))
            .catch(this.handleError);
    }


    //     postHttpData(url: string, paramsJSON: any): Observable<any> {
    //         let params: URLSearchParams = new URLSearchParams();
    //         for (let param in paramsJSON) {
    //             params.append(param, paramsJSON[param]);
    //         }
    //         return this.http.post(encodeURI(config.webServer + url), params).map(response => response.json()).catch(this.handleError);
    //     }
}           