import { Component, OnInit, ViewChild } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import { CmdbService } from '../../../../core/service/cmdb-service.service';

declare var cookie: any;
@Component({
  selector: "report-center",
  templateUrl: "./../view/report-center.component.html",
  styleUrls: ["./style.css"],
})
export class ReportCenterComponent implements OnInit {
  @ViewChild('reportMain')
  @ViewChild('reportMainUser')
  pageHeight: number;
  ReportViewData: Array<any> = [];
  adminData: Array<any> = [
    { name: "服务器主机统计(全部)", type: "serverHostAll" },
    { name: "服务器主机统计(各行政组)", type: "serverHostGroup" },
    { name: "综合查询", type: "comprehensiveSerach" },
    { name: "数据审计", type: "repeatHost" },
    { name: "设备出入库", type: "Device_in_and_out" },
    { name: "空白率查询", type: "blankRateSerach" },
    { name: "登录查询", type: "loginSearch" },
    { name: "认领率", type: "claimRate" },
    { name: "待下架主机清单", type: "removedMachine" },
    { name: "意见反馈列表", type: "opinionList" },
    { name: "错误反馈列表", type: "errorList" },
  ];
  leaderData: Array<any> = [
    { name: "服务器主机统计(全部)", type: "serverHostAll" },
    { name: "服务器主机统计(各行政组)", type: "serverHostGroup" },
  ];
  userData: Array<any> = [
    { name: "服务器主机统计(全部)", type: "serverHostUser" },
  ];
  activeGroupIndex: number = 0;
  updateTime: string = "2020-01-29 16：30：32";
  isadmin: any = 0;
  pageSize: number = 10;
  reportType: "";
  reportDetail: string = "";
  adminGroupId = ""; // 行政组id
  adminGroupList: Array<any> = []

  constructor(private sanitizer: DomSanitizer,private CmdbService: CmdbService) {}
  ngOnInit() {
    this.isadmin = new cookie().getCookieValue("isAdmin");
    if (this.isadmin == "30") {
      this.ReportViewData = this.adminData;
      this.queryInstance()
    } else if (this.isadmin === "group") {
      this.ReportViewData = this.leaderData;
      this.queryInstance()
    } else {
      this.ReportViewData = this.userData;
    }
    this.reportType = this.ReportViewData[0].type;
    this.pageHeight = document.documentElement.clientHeight - 110;
    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
  }
  // 切换报表分组
  reportGroupChange(index: number, data: any) {
    this.activeGroupIndex = index;
    this.reportType = data.type;
    if (
      data.type === "serverHostAll" ||
      data.type === "serverHostGroup" ||
      data.type === "serverHostUser"
    ) {
      this.reportDetail = "";
    } else {
      this.reportDetail = "reportDetail";
    }
  }
  getBack(type: string) {
    this.reportDetail = type;
  }
  /**
   * 获取所有行政组
   * @param keyword 
   */
   queryInstance(): void {
    let url = `instance/queryInstance.do?moduleID=172&pageSize=30&pageNum=1`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        this.adminGroupList = data.data.resultSet
      }
    })
  }
  /**
   * 行政组切换
   */
   adminGroupChange() {

   }
  // 获取行政组下主机统计信息

  // 导出页面未pdf
  exportPdf() {
    this.pageSize = 50;
    console.log("export");
  }
}
