import { Component, OnInit } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({
  selector: "report-center",
  templateUrl: "./../view/report-center.component.html",
  styleUrls: ['./style.css']
})
export class ReportCenterComponent implements OnInit {
  pageHeight: number;
  reportList: Array<any> = [
    {title: '服务器主机统计(全部)'},
    {title: '服务器主机统计（各行政组）'},
    {title: '服务器主机统计（各行政组）'},
  ];
  activeGroupIndex: number = 0;
  updateTime: string = '2020-01-29 16：30：32'
  adminGroup = ''  // 行政组id
  isAdmin = 0
  pageSize: number = 10

  constructor(private sanitizer: DomSanitizer) {}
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
  }
  // 切换报表分组
  reportGroupChange(index: number) {
    this.activeGroupIndex = index
  }
  // 导出页面未pdf
  exportPdf() {
    this.pageSize = 50
    console.log('export')
  }
}
