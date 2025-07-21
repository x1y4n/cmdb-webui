import { Component, OnInit, ViewChild, ElementRef } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { ReportService } from "../report-service";
import * as html2canvas from "html2canvas";
import jsPDF from "jspdf";
const E = html2canvas as any;
declare var cookie: any;
@Component({
  selector: "report-center",
  templateUrl: "./../view/report-center.component.html",
  styleUrls: ["./style.css"],
})
export class ReportCenterComponent implements OnInit {
  @ViewChild("reportMain") reportMain: any;
  @ViewChild("reportMainUser") reportMainUser: any;
  @ViewChild("reportMainGroup") reportMainGroup: any;
  @ViewChild("reportCheckResult") reportCheckResult: any;
  pageHeight: number;
  ReportViewData: Array<any> = [];
  adminUserData: Array<any> = [
    { name: "服务器主机统计(全部)", type: "serverHostAll" },
    { name: "服务器主机统计(各行政组)", type: "serverHostGroup" },
    { name: "服务器主机统计", type: "serverHostUser" },
    { name: "错误反馈列表", type: "errorList" },
    { name: "意见反馈列表", type: "opinionList" },
    { name: "综合查询", type: "comprehensiveSerach" },
    { name: "数据审计", type: "repeatHost" },
    { name: "设备出入库", type: "Device_in_and_out" },
    { name: "空白率查询", type: "blankRateSerach" },
    { name: "登录查询", type: "loginSearch" },
    { name: "认领率", type: "claimRate" },
    { name: "待下架主机清单", type: "removedMachine" },
  ];
  adminData: Array<any> = [
    { name: "服务器主机统计(全部)", type: "serverHostAll" },
    { name: "服务器主机统计(各行政组)", type: "serverHostGroup" },
    { name: "错误反馈列表", type: "errorList" },
    { name: "意见反馈列表", type: "opinionList" },
    { name: "综合查询", type: "comprehensiveSerach" },
    { name: "数据审计", type: "repeatHost" },
    { name: "设备出入库", type: "Device_in_and_out" },
    { name: "空白率查询", type: "blankRateSerach" },
    { name: "登录查询", type: "loginSearch" },
    { name: "认领率", type: "claimRate" },
    { name: "待下架主机清单", type: "removedMachine" },
    { name: "巡检结果统计", type: "checkResult" },
    { name: "库房统计", type: "warehouseStatistics" },
    { name: "设备统计", type: "deviceStatistics" },
  ];
  leaderData: Array<any> = [
    { name: "服务器主机统计(全部)", type: "serverHostAll" },
    { name: "服务器主机统计(各行政组)", type: "serverHostGroup" },
    { name: "巡检结果统计", type: "checkResult" },
    { name: "库房统计", type: "warehouseStatistics" },
  ];
  userData: Array<any> = [{ name: "服务器主机统计", type: "serverHostUser" }];
  activeGroupIndex: number = 0;
  updateTime: string = "";
  isadmin: any = "";
  trueName: any = "";
  pageSize: number = 10;
  isShowSizeChanger: boolean = true;
  reportType: string = "";
  reportDetail: string = "";
  adminGroupName = ""; // 行政组名
  adminGroupList: Array<any> = [];
  // 管理员、普通用户双重身份
  adminAndUserTrueNameList: Array<any> = ["王厦", "黄豁"];
  // 管理员用户
  adminTrueNameList: Array<any> = ["配置管理员", "姜婷婷", "刘钊"];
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
  isDownload: boolean = false;
  constructor(
    private sanitizer: DomSanitizer,
    private CmdbService: CmdbService,
    private ELRef: ElementRef,
    private ReportService: ReportService
  ) {}
  ngOnInit() {
    this.trueName = new cookie().getCookieValue("trueName");
    this.isadmin =
      this.adminAndUserTrueNameList.indexOf(this.trueName) !== -1
        ? "adminAndUser"
        : this.adminTrueNameList.indexOf(this.trueName) !== -1
        ? "admin"
        : this.leaderTrueNameList.indexOf(this.trueName) !== -1
        ? "leader"
        : "";
    if (this.isadmin === "adminAndUser") {
      this.ReportViewData = this.adminUserData;
    } else if (this.isadmin == "admin") {
      this.ReportViewData = this.adminData;
    } else if (this.isadmin === "leader") {
      this.ReportViewData = this.leaderData;
    } else {
      this.ReportViewData = this.userData;
    }
    if (this.isadmin) {
      this.queryInstance();
      setTimeout(() => {
        this.reportMain.getServerAndHostReportAll();
      }, 300);
    } else {
      setTimeout(() => {
        this.reportMainUser.getReportByGeneralUser();
      }, 300);
    }
    this.reportType = this.ReportViewData[0].type;
    this.pageHeight = document.documentElement.clientHeight - 110;
    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event: any) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
  }
  // 切换报表分组
  reportGroupChange(index: number, data: any) {
    this.activeGroupIndex = index;
    this.reportType = data.type;
    console.log(this.reportDetail, this.reportType);
    if (
      data.type === "serverHostAll" ||
      data.type === "serverHostGroup" ||
      data.type === "serverHostUser" ||
      data.type === "checkResult" ||
      data.type === "warehouseStatistics"||
      data.type === "deviceStatistics"
    ) {
      this.reportDetail = "";
    } else {
      this.reportDetail = "";
      setTimeout(() => {
        this.reportDetail = "reportDetail";
      }, 2);
    }
    if (data.type === "serverHostAll")
      setTimeout(() => {
        this.reportMain.getServerAndHostReportAll();
      }, 200);
    if (data.type === "serverHostGroup") {
      this.adminGroupName = this.adminGroupList[0];
      setTimeout(() => {
        this.reportMainGroup.getServerAndHostByGroup();
      }, 200);
    }
    if (data.type === "serverHostUser") {
      setTimeout(() => {
        this.reportMainUser.getReportByGeneralUser();
      }, 200);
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
    let url = `reportCenter/getMaintainOfManager.do`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data: any) => {
      if (data.code == "000000") {
        this.adminGroupList = data.data;
      }
    });
  }
  /**
   * 行政组切换
   */
  adminGroupChange() {
    setTimeout(() => {
      this.reportMainGroup.getServerAndHostByGroup();
    }, 200);
  }
  // 获取行政组下主机统计信息

  exportPdf() {
    this.pageSize = 1000;
    this.isShowSizeChanger = false;
    this.isDownload = true;
    if ("serverHostAll" === this.reportType) {
      this.reportMain.getGroupInfoByFilter(true);
    } else if ("serverHostGroup" === this.reportType) {
      this.reportMainGroup.getGroupInfoByFilter(true);
    } else {
      this.reportMainUser.getMaintainGroupByFilter(true);
      this.reportMainUser.getServerListByFilter(true);
    }
    let that = this;
    // 延长页面渲染时间
    let time = 0;
    if (this.reportType !== "serverHostUser") {
      time = 500;
    } else if (this.reportMainUser.totalGroupNum.length < 5) {
      time = 1500;
    } else if (this.reportMainUser.totalGroupNum.length < 10) {
      time = 2000;
    } else if (this.reportMainUser.totalGroupNum.length < 15) {
      time = 3000;
    } else if (this.reportMainUser.totalGroupNum.length < 20) {
      time = 4000;
    } else if (this.reportMainUser.totalGroupNum.length < 25) {
      time = 5000;
    } else if (this.reportMainUser.totalGroupNum.length < 30) {
      time = 6000;
    } else {
      time = 7000;
    }
    setTimeout(() => {
      const targetDom = document.getElementById("exportPdf");
      let reportName =
        this.ReportViewData.find((ele) => {
          return ele.type === this.reportType;
        }).name || "";
      const title = reportName + this.formatTime(new Date());
      const options = {
        allowTaint: true,
        height: targetDom.scrollHeight,
        windowHeight: targetDom.scrollHeight,
      };
      html2canvas(targetDom, options).then(function (canvas) {
        var context = canvas.getContext("2d");
        context.imageSmoothingEnabled = false;
        var pageData = canvas.toDataURL("image/jpeg", 1.0);
        var img = new Image();
        const width = targetDom.clientWidth; // / 4
        const height = targetDom.clientHeight;
        img.src = pageData;
        img.onload = function () {
          // 获取dom高度、宽度
          img.width = img.width / 10;
          img.height = img.height / 10;
          img.style.transform = "scale(0.1)";
          let pdf;
          if (width > height) {
            // 此可以根据打印的大小进行自动调节
            pdf = new jsPDF("l", "mm", [width * 0.1, height * 0.1]);
          } else {
            pdf = new jsPDF("p", "mm", [width * 0.1, height * 0.1]);
          }
          pdf.addImage(pageData, "jpeg", 0, 0, width * 0.1, height * 0.1);
          pdf.save(title + ".pdf");
          that.pageSize = 10;
          that.isShowSizeChanger = true;
          that.isDownload = false;
          if ("serverHostAll" === that.reportType) {
            that.reportMain.getGroupInfoByFilter();
          } else if ("serverHostGroup" === that.reportType) {
            that.reportMainGroup.getGroupInfoByFilter();
          } else {
            that.reportMainUser.getMaintainGroupByFilter();
            that.reportMainUser.getServerListByFilter();
          }
        };
      });
    }, time);
  }
  formatTime(dateTime: any) {
    let currentDate = new Date(dateTime);
    let Y: any = currentDate.getFullYear();
    let M: any = currentDate.getMonth() + 1;
    let D: any = currentDate.getDate();
    if (M < 10) {
      M = "0" + M;
    }
    if (D < 10) {
      D = "0" + D;
    }
    return `${Y}${M}${D}`;
  }
}
