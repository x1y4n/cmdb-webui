import { Component, OnInit } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";
import { ConfigService } from "../config.service";
import { CmdbService } from "../../../../core/service/cmdb-service.service";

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
  displayData = [...this.data];
  totalNum: number = 100;
  taskLoading: boolean = false;

  constructor(
    private sanitizer: DomSanitizer,
    private route: ActivatedRoute,
    private router: Router,
    private configService: ConfigService,
    private CmdbService: CmdbService
  ) {}
  ngOnInit() {
    this.pageHeight = document.documentElement.clientHeight - 110;
    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
    this.queryReportPushJobList()
  }
  
  /**
   * 获取报表推送列表
   * @param value
   */
  queryReportPushJobList() {
    let url = `noticeSetting/queryReportPushJobList.do`;
    let params = `?pageIndex=${this.pageIndex}&pageSize=${this.pageSize}&taskName=${this.taskKeyword}`;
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
        this.queryReportPushJobList();
      }
    });
  }
  filterGroupChange(value: string[]): void {
    // this.searchAddress = value;
    // this.search();
  }

  sortChange(sortName: string, value: string): void {
    // this.sortName = sortName;
    // this.sortValue = value;
    // for (const key in this.sortMap) {
    //   this.sortMap[ key ] = (key === sortName ? value : null);
    // }
    // this.search(this.searchNameList, this.searchAddressList);
  }

  pageIndexChange() {}
  pageSizeChange() {}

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
    }
  }
  // 关键词搜索
  taskSearch() {}
}
