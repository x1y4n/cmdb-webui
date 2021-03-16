import { Component, OnInit, ViewChild, ElementRef } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
// import  html2canvas from 'html2canvas'
import * as html2canvas from "html2canvas";
import jsPDF from "jspdf";
// require('../../../../../resource/global/plugins/bootstrap/js/bootstrap.min.js')
const E = html2canvas as any;
declare var cookie: any;
// declare var HTML2canvas = html2canvas;
@Component({
  selector: "report-center",
  templateUrl: "./../view/report-center.component.html",
  styleUrls: ["./style.css"],
})
export class ReportCenterComponent implements OnInit {
  @ViewChild("reportMain") reportMain: any;
  @ViewChild("reportMainUser") reportMainUser: any;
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
  adminGroupName = ""; // 行政组名
  adminGroupList: Array<any> = [];

  constructor(
    private sanitizer: DomSanitizer,
    private CmdbService: CmdbService,
    private ELRef: ElementRef
  ) {}
  ngOnInit() {
    this.isadmin = new cookie().getCookieValue("isAdmin");
    this.isadmin = "";
    if (this.isadmin == "30") {
      this.ReportViewData = this.adminData;
      this.queryInstance();
      setTimeout(() => {
        this.reportMain.getServerAndHostReportAll();
      }, 300);
    } else if (this.isadmin === "group") {
      this.ReportViewData = this.leaderData;
      this.queryInstance();
      setTimeout(() => {
        this.reportMain.getServerAndHostReportAll();
      }, 300);
    } else {
      this.ReportViewData = this.userData;
      setTimeout(() => {
        this.reportMainUser.getReportByGeneralUser();
      }, 300);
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
    if (data.type === "serverHostAll")
      this.reportMain.getServerAndHostReportAll();
    if (data.type === "serverHostGroup") {
      this.adminGroupName = this.adminGroupList[0];
      setTimeout(() => {
        this.reportMain.getServerAndHostByGroup();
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
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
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
      this.reportMain.getServerAndHostByGroup();
    }, 200);
  }
  // 获取行政组下主机统计信息

  exportPdf(){
    const targetDom = document.getElementById('exportPdf')
    const title = '这是导出pdf的标题'
    const options = {
        allowTaint: true,
        height: targetDom.scrollHeight,
        windowHeight: targetDom.scrollHeight,
    }
    html2canvas(targetDom, options).then(function(canvas) {
        var context = canvas.getContext('2d')
        // context.mozImageSmoothingEnabled = false
        // context.webkitImageSmoothingEnabled = false
        // context.msImageSmoothingEnabled = false
        context.imageSmoothingEnabled = false
        var pageData = canvas.toDataURL('image/jpeg', 1.0)
        var img = new Image()
        const width = document.documentElement.clientWidth // / 4
        const height = document.documentElement.clientHeight
        img.src = pageData
        img.onload = function () {
            // 获取dom高度、宽度
            img.width = img.width / 2
            img.height = img.height / 2
            img.style.transform = 'scale(0.5)'
            let  pdf;
            if (width > height) {
                // 此可以根据打印的大小进行自动调节
                // eslint-disable-next-line
                pdf = new jsPDF('l', 'mm', [
                    width * 0.505,
                    height * 0.545
                ])
            } else {
                // eslint-disable-next-line
                pdf = new jsPDF('p', 'mm', [
                    width * 0.505,
                    height * 0.545
                ])
            }
            pdf.addImage(
                pageData,
                'jpeg',
                0,
                0,
                width * 0.505,
                height * 0.545
            )
            pdf.save(title + '.pdf')
            
        }
    })
  }
  // 导出页面未pdf
  // exportPdf() {
  //   this.pageSize = 50;
  //   // let ele = document.getElementById("exportPdf");
  //   // let ele = this.ELRef.nativeElemeSnt.querySelectorAll('.exportPdf')[0]
  //   // console.log("export", html2canvas, ele);
  //   var pdf = new jsPDF('p','pt','a4');
  //   // console.log(pdf)
  //   console.log(html2canvas)
    
  //   E(document.getElementById("exportPdf")).then((canvas: any) => {
  //     // canvas为转换后的Canvas对象
  //     var contentWidth = canvas.width;
  //     var contentHeight = canvas.height;
  //     var imgWidth = 555.28;
  //     var imgHeight = 555.28/contentWidth * contentHeight;
  //     console.log('print')
  //     let oImg = new Image();
  //     oImg.src = canvas.toDataURL(); // 导出图片
  //     imgWidth = 555.28;
  //     imgHeight = 555.28/contentWidth * contentHeight;
  //     pdf.addImage(oImg.src, 'JPEG', 20, 20, imgWidth, imgHeight );
  //     // this.downloadCodeImg(oImg.src);
  //     return pdf
  //   });
  // }
  downloadCodeImg(codeIMG: any) {
    let link = document.createElement("a");
    let url = codeIMG; //codeIMG  要下载的路径
    // 将url转成blob地址
    fetch(url)
      .then((res) => res.blob())
      .then((blob) => {
        // 将链接地址字符内容转变成blob地址
        link.href = URL.createObjectURL(blob);
        link.download = "pic";
        document.body.appendChild(link);
        link.click();
      });
  }
}
