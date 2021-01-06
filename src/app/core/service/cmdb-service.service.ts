import { Injectable, EventEmitter } from '@angular/core';
import { Jsonp, Http, Headers, URLSearchParams, ResponseContentType, RequestOptions } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import { Subject } from 'rxjs/Subject';
import { ActivatedRoute, Router } from '@angular/router';
// import { EventEmitter } from 'elenium-webdriver';
declare var config: any;
declare let toastr: any;
declare let cookie: any;
declare var $: any;
declare var swal: any
@Injectable()

export class CmdbService {

    ws: WebSocket;
    option: any

    options: any

    draggable: any

    Magnify: any

    TOUCH_START_EVENT: any
    session: string;

    //修改后的用户名
    changeUsername: string = ''

    treeFresh: any;

    tabInfos: any;

    moduleNodeInfo: any;

    currentSite: string = "CMDB";
    
    //发布nav收缩 相应组件订阅 延迟被发布
    private navSubject: Subject<string> = new Subject()
    private navObservable: Observable<string> = this.navSubject.asObservable()


    //发布当前用户信息 相应组建订阅
    private changeUserSubject: Subject<string> = new Subject()
    private changeUserObservable: Observable<string> = this.changeUserSubject.asObservable()

    //发布当前查询结果 相应组建订阅
    private searchSubject: Subject<string> = new Subject()
    private searchObservable: Observable<string> = this.searchSubject.asObservable()

    constructor(private router: Router, private jsonp: Jsonp, private http: Http) {
        this.treeFresh = new EventEmitter();
        this.tabInfos = new EventEmitter();
        this.moduleNodeInfo = new EventEmitter()
    }



    setSize(size: string) {
        this.navSubject.next(size)
    }
    getSize() {
        return this.navObservable
    }

    setUser(user: string) {
        this.changeUsername = user
        this.changeUserSubject.next(user)
    }
    getUser() {
        return this.changeUserObservable
    }
    setMenu(menu: Array<any>) {
      new cookie().setCookie("menu", JSON.stringify(menu), 2 * 60, "/");
    }
    getMenu() {
      var menu = new cookie().getCookieValue("menu");
      menu = menu ? JSON.parse(menu) : ''
      return menu
    }
    setResult(param: any) {
        this.searchSubject.next(param)
    }

    getResult() {
        return this.searchObservable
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
    getHireId() {
      let arrCookie = document.cookie.split("; ")
      for (let i in arrCookie) {
          let arr = arrCookie[i].split('=')
          if (arr[0] == 'hireID') {
              return arr[1]
          }
      }
  }


    //登录过期跳转
    loginError(data: any) {
        let tempimg = new cookie().getCookieValue("img")
        let hireID = new cookie().getCookieValue("hireID")
        // if (data._body == '{"code":"000110","data":null,"message":"会话已失效，请重新登录！"}' || (!tempimg&&window.location.href.indexOf('login')<0)) {
        if (data._body == '{"code":"000110","data":null,"message":"会话已失效，请重新登录！"}' || ((!tempimg && !hireID)&&window.location.href.indexOf('login')<0)) {
            $('.modal-backdrop').remove();
            if (document.querySelector(".ui-loading")) {
                $(".ui-loading").remove()
            }
            swal("登录过期", "请重新登录", "error")
            this.router.navigate(["/", "login"]);
            toastr.clear([toastr]);
            $('.modal-backdrop').style.display = 'none';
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
    postDataByFullUrl(url: string, params?: any, contentType?: string): Observable<any> {
        // this.getSessionID()

        var headers = new Headers();
        headers.append("Content-Type", contentType || "application/x-www-form-urlencoded");
        // headers.append("Cookie", 'JSESSIONID=' + this.session);
        return this.http.post((config.webServer + encodeURI(url)), contentType ? params : encodeURI(params), { headers: headers, withCredentials: true })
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

    getAutoFindList() {
        let list: any = { "code": "000000", "data": [{ "changeJson": "[{\"attributeName\":\"名称\",\"originValue\":\"minion160\",\"attributeColumnName\":\"Name\",\"autoFindValue\":\"zorkdata-160\"},{\"attributeName\":\"CPU\",\"originValue\":\"\",\"attributeColumnName\":\"CPU_369\",\"autoFindValue\":\"Intel(R) Xeon(R) CPU E5-2683 v3 @ 2.00GHz\"},{\"attributeName\":\"CPU数量核数\",\"originValue\":\"\",\"attributeColumnName\":\"CPUSHULIANGHESHU_370\",\"autoFindValue\":\"1*2\"},{\"attributeName\":\"内存\",\"originValue\":\"\",\"attributeColumnName\":\"NEICUN_371\",\"autoFindValue\":\"4GB\"},{\"attributeName\":\"本地磁盘\",\"originValue\":\"\",\"attributeColumnName\":\"BENDICIPAN_372\",\"autoFindValue\":\"59GB\"}]", "ciCode": "ZJ0000271866", "description": "", "findInstanceID": 55, "findName": "采集主机信息", "id": 3, "instanceName": "minion160", "instanceTableName": "MD_45_83_ZHUJI", "maintainGroupID": 11, "moduleID": 83, "moduleInstanceID": 41938, "moduleName": "主机", "status": "待确认", "time": "2018-04-10 12:23:57" }, { "changeJson": "[{\"attributeName\":\"CPU\",\"originValue\":\"\",\"attributeColumnName\":\"CPU_369\",\"autoFindValue\":\"Intel(R) Xeon(R) CPU E5-2683 v3 @ 2.00GHz\"},{\"attributeName\":\"CPU数量核数\",\"originValue\":\"\",\"attributeColumnName\":\"CPUSHULIANGHESHU_370\",\"autoFindValue\":\"1*2\"},{\"attributeName\":\"内存\",\"originValue\":\"\",\"attributeColumnName\":\"NEICUN_371\",\"autoFindValue\":\"4GB\"},{\"attributeName\":\"本地磁盘\",\"originValue\":\"\",\"attributeColumnName\":\"BENDICIPAN_372\",\"autoFindValue\":\"35GB\"}]", "ciCode": "ZJ0000271865", "description": "", "findInstanceID": 55, "findName": "采集主机信息", "id": 2, "instanceName": "zorkdata-157", "instanceTableName": "MD_45_83_ZHUJI", "maintainGroupID": 11, "moduleID": 83, "moduleInstanceID": 41937, "moduleName": "主机", "status": "待确认", "time": "2018-04-10 12:23:57" }, { "changeJson": "[{\"attributeName\":\"CPU\",\"originValue\":\"\",\"attributeColumnName\":\"CPU_369\",\"autoFindValue\":\"Genuine Intel(R) CPU @ 2.20GHz\"},{\"attributeName\":\"CPU数量核数\",\"originValue\":\"\",\"attributeColumnName\":\"CPUSHULIANGHESHU_370\",\"autoFindValue\":\"1*4\"},{\"attributeName\":\"内存\",\"originValue\":\"\",\"attributeColumnName\":\"NEICUN_371\",\"autoFindValue\":\"8GB\"},{\"attributeName\":\"本地磁盘\",\"originValue\":\"\",\"attributeColumnName\":\"BENDICIPAN_372\",\"autoFindValue\":\"28GB\"}]", "ciCode": "ZJ0000271862", "description": "", "findInstanceID": 55, "findName": "采集主机信息", "id": 1, "instanceName": "zorkdata-4", "instanceTableName": "MD_45_83_ZHUJI", "maintainGroupID": 11, "moduleID": 83, "moduleInstanceID": 41934, "moduleName": "主机", "status": "待确认", "time": "2018-04-10 12:23:56" }], "message": "" }

        return list
    }


    /**
     * 
     * @param element
     * @param arg
     * @param self
     */

    initDialog(element: any, self: any) {
        if (element.length !== 0) {
            let _this = self
            // setTimeout(() => {
            let screenWidth = screen.availWidth;      //浏览器的宽
            let screenHeight = screen.availHeight;    //浏览器的高
            return element.dialog({
                autoOpen: false,
                height: screenHeight * 0.9 - 90,
                width: screenWidth * 0.7,

                modal: 0,
                draggable: !0,
                resizable: !0,
                open: function (e: any, ui: any) {

                    console.log("我是")
                    var $dialog = $(this);
                    var atext = $(".ui-dialog-titlebar-close")
                        .replaceWith('<p class="ui-xlgwr"> <span class="ui-icon ui-icon-extlink">extlink</span><span class="ui-icon ui-icon-closethick">close</span></p>');
                    var flag = true;
                    $(".ui-xlgwr>span").click(function () {
                        console.log("嗨")
                        var spantext = $(this).text();
                        //alert("ok:ui-span" + spantext);
                        if (spantext == "extlink") {

                            if (window.screen) {              //判断浏览器是否支持window.screen判断浏览器是否支持screen
                                var myw = screen.availWidth;   //定义一个myw，接受到当前全屏的宽
                                var myh = screen.availHeight;  //定义一个myw，接受到当前全屏的高
                                //window.moveTo(0, 0);           //把window放在左上脚
                                //window.resizeTo(myw, myh);     //把当前窗体的长宽跳转为myw和myh
                                $dialog.dialog({
                                    position: ['left', 'top'],
                                    width: myw,
                                    height: myh - 90,
                                }).parent().css({
                                    top: 0,
                                    left: 0
                                });


                            } else {
                                $dialog.dialog({
                                    position: 'center',
                                    width: 800,
                                    height: 600
                                });
                            }
                            // } else if (spantext == "minusthick") {
                            //     $dialog.dialog({
                            //         position: 'buttom',
                            //         width: 810,
                            //         height: 610
                            //     })
                        } else if (spantext == "close") {
                            $dialog.dialog("close");
                        } else {
                            alert("请选择正确的图标,谢谢.");
                        }
                    });
                    $(".ui-draggable-handle").dblclick(function () {
                        console.log("hahahahahaha");
                        if (window.screen) {              //判断浏览器是否支持window.screen判断浏览器是否支持screen
                            var myw = screen.availWidth;   //定义一个myw，接受到当前全屏的宽
                            var myh = screen.availHeight;  //定义一个myw，接受到当前全屏的高
                            //window.moveTo(0, 0);           //把window放在左上脚
                            //window.resizeTo(myw, myh);     //把当前窗体的长宽跳转为myw和myh
                            if (flag) {
                                flag = false;
                                $dialog.dialog({
                                    position: ['left', 'top'],
                                    width: myw,
                                    height: myh - 90,
                                }).parent().css({
                                    top: 0,
                                    left: 0
                                });
                            } else {
                                flag = true;
                                $dialog.dialog({
                                    position: ['left', 'top'],
                                    width: myw * 0.7,
                                    height: myh * 0.9 - 90
                                }).parent().css({
                                    top: 0.05 * myh - 30,
                                    left: 0.15 * myw
                                });
                            }

                        }
                    })

                    // $('#NewOrEditModalInstance').mousedown(function(e:any){
                    //     console.log("mousedown")
                    //     var scrollLeft = document.body.scrollLeft;
                    //     var scrollTop = document.body.scrollTop;
                    //     let offset = $(this).offset(); //DIV在页面的位置
                    //     var x = e.pageX - offset.left;//获得鼠标指针离DIV元素左边界的距离
                    //     var y = e.pageY - offset.top;//获得鼠标指针离DIV元素上边界的距离
                    //     console.log(offset)
                    //     console.log(x)
                    //     console.log(y)
                    //     $(document).bind("mousemove",function(ev:any){//绑定鼠标的移动事件，因为光标在DIV元素外面也要有效果，所以要用doucment的事件，而不用DIV元素的事件
                    //         console.log("mousemove")
                    //         $(".window").add('#NewOrEditModalInstance').stop();//加上这个之后
                    //         var _x = ev.pageX - x;//获得X轴方向移动的值
                    //         var _y = ev.pageY - y;//获得Y轴方向移动的值
                    //          //在该DIV的范围内拖动
                    //         var pElement = $("body"),
                    //         pWidth = pElement.width(),
                    //         pHeight = pElement.height();
                    //         //移动的div，以window为例
                    //         var element = $(".window"),
                    //         eWidth = element.width(),
                    //         eHeight = element.height();
                    //         if(_x+eWidth>pWidth){
                    //             _x=_x;
                    //         }
                    //         if(_x<0){
                    //             _x=_x;
                    //         }
                    //         if(_y<0){
                    //             _y=_x;
                    //         }
                    //         if(_y+eHeight>pHeight){
                    //             _y=_y;
                    //         }
                    //         $(".window").add('#NewOrEditModalInstance').animate({left:_x+"px",top:_y+"px"},10);
                    //     })
                    // })
                    // $(document).mouseup(function(e:any){
                    //     console.log("mouseup")
                    //     $(this).unbind("mousemove");
                    // })
                },

            })

        }

        // console.log(screen.availWidth)
        // console.log(screen.availHeight)
        // console.log(window.screenLeft)
        // console.log(window.screenTop)
        var aaa = element.parent().attr("aria-describedby")
    }

    // websocket连接
    createObservableSocket(url: string): Observable<any> {
        this.ws = new WebSocket(url);
        return new Observable(
            observer => {
                this.ws.onmessage = (event) => observer.next(event.data);
                this.ws.onerror = (event) => observer.error(event);
                this.ws.onclose = (event) => observer.complete();
            })
    }
}

