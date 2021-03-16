import { Component, OnInit, ViewChild } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import { CmdbService } from '../../../../core/service/cmdb-service.service';
import * as html2canvas from 'html2canvas'

declare var cookie: any;
@Component({
  selector: "report-center",
  templateUrl: "./../view/report-center.component.html",
  styleUrls: ["./style.css"],
})
export class ReportCenterComponent implements OnInit {
  @ViewChild('reportMain') reportMain: any
  @ViewChild('reportMainUser') reportMainUser: any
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
  adminGroupList: Array<any> = []

  constructor(private sanitizer: DomSanitizer,private CmdbService: CmdbService,) {}
  ngOnInit() {
    this.isadmin = new cookie().getCookieValue("isAdmin");
    // this.isadmin = ''
    if (this.isadmin == "30") {
      this.ReportViewData = this.adminData;
      this.queryInstance()
      setTimeout(() => {
        this.reportMain.getServerAndHostReportAll()
      }, 300);
    } else if (this.isadmin === "group") {
      this.ReportViewData = this.leaderData;
      this.queryInstance()
      setTimeout(() => {
        this.reportMain.getServerAndHostReportAll()
      }, 300);
    } else {
      this.ReportViewData = this.userData;
      setTimeout(() => {
        this.reportMainUser.getReportByGeneralUser()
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
    if(data.type === "serverHostAll") this.reportMain.getServerAndHostReportAll()
    if(data.type === "serverHostGroup") {
      this.adminGroupName = this.adminGroupList[0]
      setTimeout(() => {
        this.reportMain.getServerAndHostByGroup()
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
    let url = `reportCenter/getMaintainOfManager.do`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data.code == '000000') {
        this.adminGroupList = data.data
      }
    })
  }
  /**
   * 行政组切换
   */
  adminGroupChange() {
    setTimeout(() => {
      this.reportMain.getServerAndHostByGroup()
    }, 200);
  }
  // 获取行政组下主机统计信息
   
  // 导出页面未pdf
  exportPdf() {
    this.pageSize = 50;
    let ele = document.getElementById("exportPdf")
    console.log("export",html2canvas, ele);
    (html2canvas as any)(ele, {
        onrendered: function (canvas: any) {
            var data = canvas.toDataURL();
            var docDefinition = {
                content: [{
                    image: data,
                    width: 500,
                }]
            };
            // pdfMake.createPdf(docDefinition).download("Score_Details.pdf");
        }
    });
    // (html2canvas as any)(document.getElementById("exportPdf")).then((canvas: any) => {
    //   // canvas为转换后的Canvas对象
    //   console.log('s')
    //   let oImg = new Image();
    //   oImg.src = canvas.toDataURL(); // 导出图片
    //   this.downloadCodeImg(oImg.src);
    // });
  }
  downloadCodeImg(codeIMG: any) {
    let link = document.createElement("a");
    let url = codeIMG; //codeIMG  要下载的路径
    // 将url转成blob地址
    fetch(url)
      .then(res => res.blob())
      .then(blob => {
        // 将链接地址字符内容转变成blob地址
        link.href = URL.createObjectURL(blob);
        link.download = "pic";
        document.body.appendChild(link);
        link.click();
      });
  }
}
