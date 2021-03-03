import { Injectable } from '@angular/core';
import { Jsonp, Http, Headers, URLSearchParams, ResponseContentType, RequestOptions } from '@angular/http';
// import { Observable } from 'rxjs/Observable';
import { Subject } from 'rxjs/Subject';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject, Observable  } from 'rxjs';



@Injectable()

export class ConfigService {
  taskData: Object = {};
  isListSubject = new BehaviorSubject<boolean>(true);

  constructor(private router: Router, private jsonp: Jsonp, private http: Http) {


  }
  setListInfo(data: any): void {
    this.isListSubject.next(data);
  }
  //任务列表点进去
  setTaskInfo(data: any) {
    this.taskData = data
  }
  // setListInfo(data: any) {
  //   this.isList = data
  //   console.log(data)
  // }
  getTaskInfo() {
      return this.taskData
  }
  getListInfo() : Observable<boolean>  {
    let list
    this.isListSubject.asObservable().subscribe(()=> {
      list = this.isListSubject.value
    })
    return list
  }
}