import { Injectable } from '@angular/core';
import { Jsonp, Http, Headers, URLSearchParams, ResponseContentType, RequestOptions } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import { Subject } from 'rxjs/Subject';
declare var config: any;
declare let cookie: any;
declare var $: any;

@Injectable()

export class RelaService {



    //发布当前选中关系 相应组建订阅
    private changeRelaSubject: Subject<string> = new Subject()
    private changeRelaObservable: Observable<string> = this.changeRelaSubject.asObservable()

    //保存关系之后刷nav
    private saveRelaSubject: Subject<string> = new Subject()
    private saveRelaObservable: Observable<string> = this.saveRelaSubject.asObservable()

    constructor(private jsonp: Jsonp, private http: Http) {


    }

    // 关系点进去
    setSelRela(data: any) {
        this.changeRelaSubject.next(data)
    }
    getSelRela() {
        return this.changeRelaObservable
    }

    // 保存官修
    setSaveRela(data: any) {
        this.saveRelaSubject.next(data)
    }
    getSaveRela() {
        return this.saveRelaObservable
    }


}           