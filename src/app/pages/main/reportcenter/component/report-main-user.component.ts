import { Component, OnInit, Input } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import {
  echartsHostStatusRateData,
  echartsHostTypeData,
  echartsHostEnvData,
  echartsLinuxVersionData,
} from "./data";
import { CmdbService } from '../../../../core/service/cmdb-service.service';

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({
  selector: "report-main-user",
  templateUrl: "./../view/report-main-user.component.html",
  styleUrls: ["./report-main-user.css"],
})
export class ReportMainUserComponent implements OnInit {
  pageHeight: number;
  overviewList: Array<object> = [
    { name: "系统总数", count: 233 },
    { name: "主机总数", count: 3029 },
  ];
  echartsHostStatusRateData: any = echartsHostStatusRateData;
  echartsHostTypeData: any = echartsHostTypeData;
  echartsHostEnvData: any = echartsHostEnvData;
  echartsLinuxVersionData: any = echartsLinuxVersionData;
  filterGroupArray: Array<Object> = [
    { text: 'London', value: 'London' },
    { text: 'Sidney', value: 'Sidney' }
  ];
  data = [
    {
      name   : 'John Brown',
      age    : 32,
      address: 'New York No. 1 Lake Park'
    },
    {
      name   : 'Jim Green',
      age    : 42,
      address: 'London No. 1 Lake Park'
    },
    {
      name   : 'Joe Black',
      age    : 32,
      address: 'Sidney No. 1 Lake Park'
    },
    {
      name   : 'Jim Red',
      age    : 32,
      address: 'London No. 2 Lake Park'
    }
  ];
  displayData = [ ...this.data ];
  totalNum: number = 100;
  infoEmptyRateTip = '信息空白率是指主机属性有没有值，属性包括名称/状态/是否为虚拟机/所属应用系统/部署环境/运维负责人/操作系统类型/操作系统版本/操作系统位数/CPU/物理CPU个数/总逻辑CPU核心数/内存/本地磁盘/本地磁盘详情信息/功能类型/主机序列号'
  poweroffUnremovedServerTips = '仅统计物理机'
  @Input() groupPageSize: number = 10
  @Input() serverPageSize: number = 10
  currentGroupName: string= ''

  constructor(private sanitizer: DomSanitizer, private CmdbService: CmdbService) {}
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
  /**
   * 获取个人服务器主机统计
   * @param value 
   */
  getReportByGeneralUser() {
    let url = `reportCenter/getReportByGeneralUser.do`
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      // if (data.code == '000000') {
      //   console.log(data.data)
      //   // this.overviewList
      // }
    })
  }
  //  reportCenter/getReportByGeneralUser.do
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
  // 查看当前维护组详情
  toGroupDetail(row: any) {
    console.log(row)
    this.currentGroupName = row.name
  }

  // 下架服务器
  removeServer() {}
}
