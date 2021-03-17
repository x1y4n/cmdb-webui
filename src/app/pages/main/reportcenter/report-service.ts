import { Injectable } from '@angular/core';
import { Jsonp, Http, Headers, URLSearchParams, ResponseContentType, RequestOptions } from '@angular/http';
// import { Observable } from 'rxjs/Observable';
import { Subject } from 'rxjs/Subject';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject, Observable  } from 'rxjs';



@Injectable()

export class ReportService {
  updateTime: any = '';
  constructor(private router: Router, private jsonp: Jsonp, private http: Http) {
    
  }
  //任务列表点进去
  setUpdateTime(data: any) {
    this.updateTime = data
  }
  getUpdateTime() {
      return this.updateTime
  }
}