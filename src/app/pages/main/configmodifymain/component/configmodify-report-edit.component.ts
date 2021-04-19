import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { Observable } from "rxjs/Observable";
import { Observer } from "rxjs/Observer";
import { ConfigService } from "../config.service";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { BehaviorSubject } from 'rxjs/BehaviorSubject';
import { debounceTime } from 'rxjs/operators/debounceTime';
import { switchMap } from 'rxjs/operators/switchMap';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators/map';
declare var cookie: any;
declare var toastr: any;

@Component({
  selector: "configmodify-report-edit",
  templateUrl: "./../view/configmodify-report-edit.component.html",
  styleUrls: ["./configmodify-report-edit.css"],
})
export class ConfigmodifyReportEditComponent implements OnInit {
  pageHeight: number;
  validateForm: FormGroup;
  reportTypeListOfOption: Array<any> = [];
  reportEmailListOfOption: Array<any> = [];
  reportEmailShow: Array<any> = [];
  multipleValue = ["a10", "c12"];
  noticeFrequencyOfOption: Array<any> = [
    {
      label: "每周",
      value: 1,
    },
    { label: "每月", value: 2 },
    { label: "每季度", value: 3 },
  ];
  // 管理员、普通用户双重身份
  adminAndUserTrueNameList: Array<any> = [
    "王厦",
    "黄豁",
  ];
  // 管理员用户
  adminTrueNameList: Array<any> = [
    "配置管理员",
    "姜婷婷",
    "刘钊",
  ];
  // 领导用户
  leaderTrueNameList: Array<any> = [
    "曾宏祥",
    "毛梦非",
    "高勋",
    "姜婷婷",
    "谭泽廷",
    "邹建东",
    "马辉",
  ];
  

  trueName: any = ''
  isadmin: string = ''
  searchChange$ = new BehaviorSubject('');
  randomUserUrl = 'https://api.randomuser.me/?results=5';

  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private CmdbService: CmdbService,
    private http: HttpClient
  ) {
    this.validateForm = this.fb.group({
      taskName: ["", [Validators.required], [this.userNameAsyncValidator]],
      reportType: [null, [Validators.required]],
      noticeMails: [null, [Validators.required]],
      noticeFrequencyID: [null, [Validators.required]],
    });
  }
  ngOnInit() {
    this.trueName = new cookie().getCookieValue("trueName");
    this.isadmin = this.adminAndUserTrueNameList.indexOf(this.trueName) !== -1 
        ? 'adminAndUser' : this.adminTrueNameList.indexOf(this.trueName)  !== -1
        ? "admin"
        : this.leaderTrueNameList.indexOf(this.trueName) !== -1
        ? "leader"
        : "";
    this.pageHeight = document.documentElement.clientHeight - 110;

    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
    this.getPushReportType(this.isadmin === 'adminAndUser'? '1,2' : this.isadmin ? '1' : '2');
    this.getPushReportEmails();
    if (
      this.configService.getOperationType() === 1 ||
      this.configService.getOperationType() === 2
    ) {
      this.getReportPushTaskById(this.configService.getTaskId());
    }
  }
  /**
   * 获取可选报表信息
   * roleId : 登录人员的角色（1 平台管理员和领导 0 普通用户）
   */
  getPushReportType(roleId: any) {
    let url = `noticeSetting/getPushReportType.do?roleId=${roleId}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.reportTypeListOfOption = data.data;
      }
    });
  }
  /**
   * 可推送邮箱
   */
  getPushReportEmails() {
    let url = `noticeSetting/getPushReportEmails.do`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.reportEmailListOfOption = data.data;
        this.onSearch()
      }
    });
  }
  onSearch(value?: string): void {
    this.reportEmailShow = this.reportEmailListOfOption.filter(ele => {
      return ele && value && ele.toLowerCase().indexOf(value.toLowerCase()) !== -1 || !value
    }).splice(0, 20)
    let noticeMails = this.validateForm.value.noticeMails
    let mailList =  noticeMails ? noticeMails.split(',') : []
    mailList.forEach((ele: any) => {
      if(this.reportEmailListOfOption.indexOf(ele) !== -1 && this.reportEmailShow.indexOf(ele) !== -1) {
        this.reportEmailShow.push(ele)
      }
    });
  }
  /**
   * 查询推送任务详情
   */
  getReportPushTaskById(id: number) {
    let url = `noticeSetting/getReportPushTaskById.do?id=${id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        const {
          TaskName,
          ReportType,
          NoticeMails,
          NoticeFrequencyID,
        } = data.data;
        this.validateForm.patchValue({ taskName: TaskName });
        this.validateForm.patchValue({ reportType: ReportType.split(",") });
        this.validateForm.patchValue({ noticeMails: NoticeMails.split(",") });
        this.validateForm.patchValue({ noticeFrequencyID: NoticeFrequencyID });
      }
    });
  }
  submitForm = ($event: any, value: any) => {
    $event.preventDefault();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsDirty();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  };

  userNameAsyncValidator = (control: FormControl) =>
    Observable.create((observer: Observer<ValidationErrors>) => {
      if (!control.value) {
        observer.next({ expty: true });
      } else if (control.value.length > 20) {
        observer.next({ maxLength: true });
      } else {
        observer.next(null);
      }
      observer.complete();
    });
  resetForm(): void {
    this.configService.setListInfo(true);
  }
  /**
   * taskState 是否启动任务 0 停止 1 启动 
   */
  toSave(event: any, taskState?: number) {
    if(this.configService.getOperationType() === 0) {
      this.addReportPushJob(taskState);
    } else {
      this.modifyReportPushJob(taskState)
    }
  }
  /**
   * 添加报表推送任务
   */
  addReportPushJob(taskState?: number) {
    let url = `noticeSetting/addReportPushJob.do`;
    const {
      taskName,
      reportType,
      noticeMails,
      noticeFrequencyID,
    } = this.validateForm.value;
    let params = `taskName=${taskName}&reportType=${reportType.join(
      ","
    )}&noticeMails=${noticeMails.join(
      ","
    )}&noticeFrequencyID=${noticeFrequencyID}&taskState=${taskState}`;
    this.CmdbService.postDataByFullUrl(url, params).subscribe((data) => {
      if (data.code == "000000") {
        this.configService.setListInfo(true);
        toastr["success"](data.message);
      } else {
        toastr["warning"](data.message);
      }
    });
  }
  /**
   * 编辑统计报表
   */
  modifyReportPushJob(taskState?: number) {
    let url = `noticeSetting/modifyReportPushJob.do`;
    const {
      taskName,
      reportType,
      noticeMails,
      noticeFrequencyID,
    } = this.validateForm.value;
    let params = `taskName=${taskName}&reportType=${reportType.join(
      ","
    )}&noticeMails=${noticeMails.join(
      ","
    )}&noticeFrequencyID=${noticeFrequencyID}&id=${this.configService.getTaskId()}&taskState=${taskState}`;
    this.CmdbService.postDataByFullUrl(url, params).subscribe((data) => {
      if (data.code == "000000") {
        this.configService.setListInfo(true);
        toastr["success"](data.message);
      } else {
        toastr["warning"](data.message);
      }
    });
  }
  /**
   * 启动当前任务
   */
   startTask(id: any) {
    let url = `noticeSetting/startReportPushJob.do?id=${id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.configService.setListInfo(true);
      }
    });
  }
  /**
   * 查看状态跳转编辑状态
   */
  toEditForm() {
    this.configService.setOperationType(2)
  }
}
