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

    //任务行data
    taskData: any
    taskSelMach: Array<any> = []
    //机器行data
    MachineData: any


    constructor(private router: Router, private jsonp: Jsonp, private http: Http) {


    }

    //任务列表点进去
    setTaskInfo(data: any) {
        this.taskData = data
    }
    getTaskInfo() {
        return this.taskData
    }
    //任务列表点进去
    setTaskSelMach(data: any) {
        this.taskSelMach = data
    }
    getTaskSelMach() {
        return this.taskSelMach
    }


    //机器列表点进去
    setMachineInfo(data: any) {
        this.MachineData = data
    }
    getMachineInfo() {
        return this.MachineData
    }

}           