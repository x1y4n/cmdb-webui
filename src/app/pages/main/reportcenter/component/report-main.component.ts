import { Component, OnInit, Input } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import {
  echartsServerData,
  echartsAllServerData,
  echartsHostData,
  echartsAllHostData,
  echartsHostTypeData,
  echartsHostEnvData,
  echartsLinuxVersionData,
  echartsWindowsVersionData,
} from "./data";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import {ReportService} from "../report-service"

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({
  selector: "report-main",
  templateUrl: "./../view/report-main.component.html",
  styleUrls: ["./report-main.css"],
})
export class ReportMainComponent implements OnInit {
  pageHeight: number;
  overviewList: Array<object> = [
    { name: "系统总数", count: 0 },
    { name: "服务器总数", count: 0 },
    { name: "主机总数", count: 0 },
  ];
  echartsServerData: any = echartsServerData;
  echartsAllServerData: any = echartsAllServerData;
  echartsHostData: any = echartsHostData;
  echartsAllHostData: any = echartsAllHostData;
  echartsHostTypeData: any = echartsHostTypeData;
  echartsHostEnvData: any = echartsHostEnvData;
  echartsLinuxVersionData: any = echartsLinuxVersionData;
  echartsWindowsVersionData: any = echartsWindowsVersionData;
  filterGroupArray: Array<Object> = [];
  groupVaule: Array<any> = []
  data: Array<any> = [];
  displayData = [...this.data];
  infoEmptyRateTip =
    "信息空白率是指主机属性有没有值，属性包括名称/状态/是否为虚拟机/所属应用系统/部署环境/运维负责人/操作系统类型/操作系统版本/操作系统位数/CPU/物理CPU个数/总逻辑CPU核心数/内存/本地磁盘/本地磁盘详情信息/功能类型/主机序列号";
  poweroffUnremovedServerTips = "仅统计物理机";
  totalNum: number = 0;
  @Input() pageSize: number = 10;
  pageIndex: number = 1
  @Input() adminGroupName: any;
  @Input() isShowSizeChanger: boolean
  reportData: object
  pageLoading: boolean = false
  sortName: any
  sortValue: any
  @Input() isDownload: boolean;

  constructor(
    private sanitizer: DomSanitizer,
    private CmdbService: CmdbService,
    private ReportService: ReportService,
  ) {}
  ngOnInit() {
    this.pageHeight = document.documentElement.clientHeight - 110;

    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
      });
  }

  /**
   * 查看主机服务统计信息
   * @param value
   */
  getServerAndHostReportAll() {
    let url = "reportCenter/getServerAndHostReportAll.do";
    this.pageLoading = true
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.reportData = data.data
        // 总览信息
        this.overviewList.forEach((ele: any) => {
          ele.count = data.data[ele.name];
        });
        this.ReportService.setUpdateTime(data.data['更新时间'])
        // 服务器状态统计
        this.echartsServerData.series[0].data = []
        this.echartsServerData.series[0].data[0] =
          data.data["服务器状态统计"]["库房"];
        this.echartsServerData.series[0].data[1] =
          data.data["服务器状态统计"]["已上架"];
        this.echartsServerData = Object.assign({}, this.echartsServerData);
        // 各数据中心服务器状态统计
        let partsKey = Object.keys(data.data["各数据中心服务器状态统计"]);
        this.echartsAllServerData.xAxis.data = partsKey;
        this.echartsAllServerData.series[0].data = partsKey.map((ele) => {
          return data.data["各数据中心服务器状态统计"][ele]["库房"];
        });
        this.echartsAllServerData.series[1].data = partsKey.map((ele) => {
          return data.data["各数据中心服务器状态统计"][ele]["已上架"];
        });
        this.echartsAllServerData = Object.assign(
          {},
          this.echartsAllServerData
        );
        // 主机状态统计
        this.echartsHostData.series[0].data = []
        this.echartsHostData.series[0].data[0] =
          data.data["主机状态"]["运行中"];
        this.echartsHostData.series[0].data[1] =
          data.data["主机状态"]["已关机"];
        this.echartsHostData = Object.assign({}, this.echartsHostData);
        // 各数据中心主机状态统计
        let partsKeyHost = Object.keys(data.data["各数据中心主机状态统计"]);
        this.echartsAllHostData.xAxis.data = partsKeyHost;
        this.echartsAllHostData.series[0].data = partsKeyHost.map((ele) => {
          return data.data["各数据中心主机状态统计"][ele]["运行中"];
        });
        this.echartsAllHostData.series[1].data = partsKeyHost.map((ele) => {
          return data.data["各数据中心主机状态统计"][ele]["已关机"];
        });
        this.echartsAllHostData = Object.assign({}, this.echartsAllHostData);
        // 主机类型占比
        this.echartsHostTypeData.series[0].data[0].value =
          data.data["主机类型占比"]["物理机"];
        this.echartsHostTypeData.series[0].data[1].value =
          data.data["主机类型占比"]["虚拟机"];
        this.echartsHostTypeData = Object.assign({}, this.echartsHostTypeData);
        // 主机部署环境占比
        this.echartsHostEnvData.series[0].data[0].value =
          data.data["主机部署环境分布占比"]["生产"];
        this.echartsHostEnvData.series[0].data[1].value =
          data.data["主机部署环境分布占比"]["灾备"];
        this.echartsHostEnvData.series[0].data[2].value =
          data.data["主机部署环境分布占比"]["测试"];
        this.echartsHostEnvData.series[0].data[3].value =
          data.data["主机部署环境分布占比"]["仿真"];
        this.echartsHostEnvData = Object.assign({}, this.echartsHostEnvData);
        // 主机OS版本统计Top5-Linux
        let linuxKey = Object.keys(data.data["主机OS版本统计Top5-Linux"]);
        this.echartsLinuxVersionData.yAxis.data = linuxKey;
        this.echartsLinuxVersionData.series[0].data = linuxKey.map((ele) => {
          return data.data["主机OS版本统计Top5-Linux"][ele];
        });
        this.echartsLinuxVersionData = Object.assign(
          {},
          this.echartsLinuxVersionData
        );
        // 主机OS版本统计Top5-windows
        let windowsKey = Object.keys(data.data["主机OS版本统计Top5-windows"]);
        this.echartsWindowsVersionData.yAxis.data = windowsKey;
        this.echartsWindowsVersionData.series[0].data = windowsKey.map(
          (ele) => {
            return data.data["主机OS版本统计Top5-windows"][ele];
          }
        );
        this.echartsWindowsVersionData = Object.assign(
          {},
          this.echartsWindowsVersionData
        );
        // 各行政组统计
        this.filterGroupArray = Object.keys(data.data["各行政组统计"]).map(
          (ele) => {
            return {
              text: ele,
              value: ele,
            };
          }
        );
        this.getGroupInfoByFilter()
      }
      this.pageLoading = false
    });
  }
  /**
   * 筛选各行政组信息
   */
  getGroupInfoByFilter(isDownload?: boolean) {
    if(!this.reportData) return
    let datas = this.reportData['各行政组统计']
    this.totalNum = Object.keys(this.reportData["各行政组统计"]).length
    let datasFilter: Array<any> = []
    console.log(isDownload)
    if(this.groupVaule.length === 0 || isDownload) {
      datasFilter = Object.keys(this.reportData["各行政组统计"]).map(ele => {
        return datas[ele]
      })
    } else {
      datasFilter = this.groupVaule.map(ele => {
       return datas[ele]
     })
    }
    console.log(datasFilter)
    // 排序
    if(this.sortValue === 'ascend') {
      datasFilter.sort((a: any, b: any)=> {
         return a[this.sortName] < b[this.sortName] ? -1 : 1
      })
    } else if(this.sortValue === 'descend') {
      datasFilter.sort((a: any, b: any)=> {
        return a[this.sortName] > b[this.sortName] ? -1 : 1
     })
    }
     this.displayData = datasFilter
    // this.displayData = datasFilter.slice(this.pageSize * (this.pageIndex - 1), this.pageSize * this.pageIndex)
  }
  /**
   * 查询行政组下统计信息
   * @param value
   */
  getServerAndHostByGroup() {
    if (!this.adminGroupName) return;
    let url = `reportCenter/getServerAndHostByGroup.do?maintain=${this.adminGroupName}`;
    this.pageLoading = true
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.reportData = data.data
        // 总览信息
        this.overviewList.forEach((ele: any) => {
          ele.count = data.data[ele.name];
        });
        this.ReportService.setUpdateTime(data.data['更新时间'])
        // 服务器状态统计
        this.echartsServerData.series[0].data = []
        this.echartsServerData.series[0].data[0] =
          data.data["服务器状态统计"]["库房"];
        this.echartsServerData.series[0].data[1] =
          data.data["服务器状态统计"]["已上架"];
        this.echartsServerData = Object.assign({}, this.echartsServerData);
        // 各数据中心服务器状态统计
        let partsKey = Object.keys(data.data["各数据中心服务器状态统计"]);
        this.echartsAllServerData.xAxis.data = partsKey;
        this.echartsAllServerData.series[0].data = partsKey.map((ele) => {
          return data.data["各数据中心服务器状态统计"][ele]["库房"];
        });
        this.echartsAllServerData.series[1].data = partsKey.map((ele) => {
          return data.data["各数据中心服务器状态统计"][ele]["已上架"];
        });
        this.echartsAllServerData = Object.assign(
          {},
          this.echartsAllServerData
        );
        // 主机状态统计
        this.echartsHostData.series[0].data = []
        this.echartsHostData.series[0].data[0] =
          data.data["主机状态统计"]["运行中"];
        this.echartsHostData.series[0].data[1] =
          data.data["主机状态统计"]["已关机"];
        this.echartsHostData = Object.assign({}, this.echartsHostData);
        // 各数据中心主机状态统计
        let partsKeyHost = Object.keys(data.data["各数据中心主机状态统计"]);
        this.echartsAllHostData.xAxis.data = partsKeyHost;
        this.echartsAllHostData.series[0].data = partsKeyHost.map((ele) => {
          return data.data["各数据中心主机状态统计"][ele]["运行中"];
        });
        this.echartsAllHostData.series[1].data = partsKeyHost.map((ele) => {
          return data.data["各数据中心主机状态统计"][ele]["已关机"];
        });
        this.echartsAllHostData = Object.assign({}, this.echartsAllHostData);
        // 主机类型占比
        this.echartsHostTypeData.series[0].data[0].value =
          data.data["主机类型占比"]["物理机"];
        this.echartsHostTypeData.series[0].data[1].value =
          data.data["主机类型占比"]["虚拟机"];
        this.echartsHostTypeData = Object.assign({}, this.echartsHostTypeData);
        // 主机部署环境占比
        this.echartsHostEnvData.series[0].data[0].value =
          data.data["主机部署环境分布占比"]["生产"];
        this.echartsHostEnvData.series[0].data[1].value =
          data.data["主机部署环境分布占比"]["灾备"];
        this.echartsHostEnvData.series[0].data[2].value =
          data.data["主机部署环境分布占比"]["测试"];
        this.echartsHostEnvData.series[0].data[3].value =
          data.data["主机部署环境分布占比"]["仿真"];
        this.echartsHostEnvData = Object.assign({}, this.echartsHostEnvData);
        // 主机OS版本统计Top5-Linux
        let linuxKey =  Object.keys(data.data["主机OS版本统计Top5-Linux"]);
        this.echartsLinuxVersionData.yAxis.data = linuxKey;
        this.echartsLinuxVersionData.series[0].data = linuxKey.map((ele) => {
          return data.data["主机OS版本统计Top5-Linux"][ele];
        });
        this.echartsLinuxVersionData = Object.assign(
          {},
          this.echartsLinuxVersionData
        );
        // 主机OS版本统计Top5-windows
        let windowsKey = Object.keys(data.data["主机OS版本统计Top5-Windows"]);
        this.echartsWindowsVersionData.yAxis.data = windowsKey;
        this.echartsWindowsVersionData.series[0].data = windowsKey.map(
          (ele) => {
            return data.data["主机OS版本统计Top5-Windows"][ele];
          }
        );
        this.echartsWindowsVersionData = Object.assign(
          {},
          this.echartsWindowsVersionData
        );
        // 各行政组统计
        this.filterGroupArray = Object.keys(data.data["各行政组统计"]).map(
          (ele) => {
            return {
              text: ele,
              value: ele,
            };
          }
        );
        this.getGroupInfoByFilter()
      }
      this.pageLoading = false
    });
  }
  filterGroupChange(value: string[]): void {
    this.groupVaule = value
    this.getGroupInfoByFilter()
  }

  sortChange(sorts: object): void {
    this.sortName = sorts['key'];
    this.sortValue = sorts['value'];
    this.getGroupInfoByFilter()
  }

  pageSizeChange() {
    this.pageIndex = 1
    this.getGroupInfoByFilter()
  }
  pageIndexChange() {
    this.getGroupInfoByFilter()
  }
}
