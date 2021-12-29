import { Component, OnInit } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";
import { ConfigService } from "../config.service";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
declare var cookie: any;
@Component({
  selector: "noagent-report",
  templateUrl: "./../view/noagent-report.component.html",
  styleUrls: ["./noagent-report.css"],
})
export class NoagentReportComponent implements OnInit {
  pageHeight: number;
  ipKeyword: string = "";
  osKeyword: any = null;
  pageSize: number = 10;
  pageIndex: number = 1;
  data: any = [];
  dataLists: Array<any> = [];
  displayData = [...this.data];
  totalNum: number = 100;
  taskLoading: boolean = false;
  userName: string = "";
  osTypeOption: Array<any> = [];
  constructor(
    private sanitizer: DomSanitizer,
    private route: ActivatedRoute,
    private router: Router,
    private configService: ConfigService,
    private CmdbService: CmdbService
  ) {}
  ngOnInit() {
    this.userName = new cookie().getCookieValue("userName");

    this.pageHeight = document.documentElement.clientHeight - 110;
    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
    this.getOsType();
    this.queryHostList();
  }
  gotoHelp() {
    window.open("resource/helper/无agent采集帮助文档.pdf");
  }
  searchHostList() {
    this.pageIndex = 1;
    this.queryHostList();
  }
  searchHostListByOS(osval: any) {
    this.osKeyword = osval;
    this.pageIndex = 1;
    this.queryHostList();
  }
  /**
   * 获取可选操作类型
   */
  getOsType() {
    let url = "no_agent/osType";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.osTypeOption = data.data;
      }
    });
  }
  /**
   * 获取列表
   * @param value
   */
  queryHostList() {
    let url = `no_agent/host/page`;
    this.taskLoading = true;
    let params = {
      pageNum: this.pageIndex,
      pageSize: this.pageSize,
      selective: {
        localIp: this.ipKeyword,
        creator: this.userName,
        osType: this.osKeyword,
      },
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        this.displayData = data.data.list;
        this.totalNum = data.data.total;
      }
      this.taskLoading = false;
    });
  }

  /**
   * 删除报表推送任务
   * @param value
   */
  deleteTask(id: any) {
    let url = `no_agent/host/delete?id=${id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        if (this.displayData.length === 1) this.pageIndex = this.pageIndex - 1;
        this.queryHostList();
      }
    });
  }

  pageIndexChange() {
    this.queryHostList();
  }
  pageSizeChange() {
    this.queryHostList();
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
      this.configService.setTaskId(data.id);
    } else {
      this.configService.setTaskId("");
    }
  }

  multipleAdd() {
    this.configService.setIsMultiple(true);
  }
}
