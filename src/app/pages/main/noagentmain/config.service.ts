import { Injectable } from "@angular/core";
import {
  Jsonp,
  Http,
  Headers,
  URLSearchParams,
  ResponseContentType,
  RequestOptions,
} from "@angular/http";
// import { Observable } from 'rxjs/Observable';
import { Subject } from "rxjs/Subject";
import { ActivatedRoute, Router } from "@angular/router";
import { BehaviorSubject, Observable } from "rxjs";

@Injectable()
export class ConfigService {
  taskId: any = "";
  isListSubject = new BehaviorSubject<boolean>(true);
  operationType: any = 0;
  taskState: any = 0;
  isMultiple: any = false;
  constructor(
    private router: Router,
    private jsonp: Jsonp,
    private http: Http
  ) {}
  setListInfo(data: any): void {
    this.isListSubject.next(data);
  }
  //任务列表点进去
  setTaskId(data: any) {
    this.taskId = data;
  }
  // 设置操作类型
  setOperationType(data: any) {
    this.operationType = data;
  }
  setTaskState(data: any) {
    this.taskState = data;
  }
  setIsMultiple(data: any) {
    this.isMultiple = data;
  }
  getIsMultiple() {
    return this.isMultiple;
  }
  getTaskId() {
    return this.taskId;
  }
  getListInfo(): Observable<boolean> {
    let list;
    this.isListSubject.asObservable().subscribe(() => {
      list = this.isListSubject.value;
    });
    return list;
  }
  getOperationType() {
    return this.operationType;
  }
  getTaskState() {
    return this.taskState;
  }
}
