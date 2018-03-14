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

export class AutoService {

    //auto行data
    data: Array<any> = []


    constructor(private router: Router, private jsonp: Jsonp, private http: Http) {


    }


    setTaskInfo(data: any) {
        this.data = data
    }
    getTaskInfo() {
        return this.data
    }

}           