import { Component, OnInit } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";
import { ConfigService } from "../config.service";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
declare var cookie: any;
@Component({
  selector: "configmodify-report",
  templateUrl: "./../view/configmodify-report.component.html",
  styleUrls: ["./configmodify-report.css"],
})
export class ConfigmodifyReportComponent implements OnInit {
  pageHeight: number;
  taskKeyword: string = "";
  filterGroupArray: Array<Object> = [
    { text: "已生效", value: 1 },
    { text: "未生效", value: 0 },
  ];
  pageSize: number = 10;
  pageIndex: number = 1;
  data: any = [];
  dataLists: Array<any> = [];
  displayData = [...this.data];
  totalNum: number = 100;
  taskLoading: boolean = false;
  sortName: any = '';
  sortValue: any = '';
  filterValue: Array<any> = [];
  isadmin: any = "";
  adminTrueNameList: Array<any> = [
    "配置管理员",
    "姜婷婷",
    "王厦",
    "黄豁",
    "刘钊",
  ];
  leaderTrueNameList: Array<any> = [
    "曾宏祥",
    "毛梦非",
    "高勋",
    "姜婷婷",
    "谭泽廷",
    "邹建东",
    "马辉",
  ];

  constructor(
    private sanitizer: DomSanitizer,
    private route: ActivatedRoute,
    private router: Router,
    private configService: ConfigService,
    private CmdbService: CmdbService
  ) {}
  ngOnInit() {
    let trueName = new cookie().getCookieValue("trueName");
    this.isadmin =
      this.adminTrueNameList.indexOf(trueName) !== -1
        ? "admin"
        : this.leaderTrueNameList.indexOf(trueName) !== -1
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
    this.queryReportPushJobList();
  }

  /**
   * 获取报表推送列表
   * @param value
   */
  queryReportPushJobList() {
    let url = this.isadmin === 'admin' || this.isadmin ==='leader' ?
      `noticeSetting/queryReportPushJobList.do`
      : `noticeSetting/queryReportPushJobListByGeneralUser.do`
    let state = this.filterValue.length === 1 ? this.filterValue[0] : null
    let params = `?pageIndex=${this.pageIndex}&pageSize=${this.pageSize}&taskName=${this.taskKeyword}&queryCondition=${this.sortName}&querySort=${this.sortValue}&taskState=${state}`;
    this.taskLoading = true;
    this.CmdbService.getDataByFullUrl(url + params).subscribe((data) => {
      if (data.code == "000000") {
        this.displayData = data.data.list;
        this.totalNum = data.data.total;
      }
      this.taskLoading = false;
    });
  }
  /**
   * 启动报表推送任务
   * @param value
   */
  startTask(id: any) {
    let url = `noticeSetting/startReportPushJob.do?id=${id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.queryReportPushJobList();
      }
    });
  }
  /**
   * 停止报表推送任务
   * @param value
   */
  stopTask(id: any) {
    let url = `noticeSetting/stopReportPushJob.do?id=${id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.queryReportPushJobList();
      }
    });
  }
  /**
   * 删除报表推送任务
   * @param value
   */
  deleteTask(id: any) {
    let url = `noticeSetting/deleteReportPushJob.do?id=${id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        if(this.displayData.length === 1) this.pageIndex = this.pageIndex - 1
        this.queryReportPushJobList();
      }
    });
  }
  filterGroupChange(value: string[]): void {
    this.filterValue = value;
    this.queryReportPushJobList();
  }

  sortChange(sorts: object): void {
    this.sortName = sorts["key"];
    this.sortValue = sorts["value"] === 'ascend' ? 'ASC' : sorts["value"] === 'descend' ? 'DESC' : null;
    this.queryReportPushJobList();
  }

  pageIndexChange() {
    this.queryReportPushJobList()
  }
  pageSizeChange() {
    this.queryReportPushJobList()
  }

  /**
   * 新建/查看/编辑任务
   * param1: data
   * param2: type: 0 新建  1 查看  2 编辑
   */
  addOrEditTask(data?: any, type?: any) {
    this.configService.setListInfo(false);
    this.configService.setOperationType(type);
    if (type === 1 || type === 2) {
      this.configService.setTaskId(data.ID);
      this.configService.setTaskState(data.TaskState);
    } else {
      this.configService.setTaskId("");
      this.configService.setTaskState(0);
    }
  }
  // 关键词搜索
  taskSearch() {
    this.queryReportPushJobList();
  }
}
