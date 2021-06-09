import { Component, OnInit, Input } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import {
  echartsHostStatusRateData,
  echartsHostTypeData,
  echartsHostEnvData,
  echartsLinuxVersionData,
} from "./data";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { ReportService } from "../report-service";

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
    { name: "系统总数", count: 0 },
    { name: "主机总数", count: 0 },
  ];
  echartsHostStatusRateData: any = echartsHostStatusRateData;
  echartsHostTypeData: any = echartsHostTypeData;
  echartsHostEnvData: any = echartsHostEnvData;
  echartsLinuxVersionData: any = echartsLinuxVersionData;
  filterGroupArray: Array<Object> = [
    { text: "London", value: "London" },
    { text: "Sidney", value: "Sidney" },
  ];
  data = [
    {
      name: "John Brown",
      age: 32,
      address: "New York No. 1 Lake Park",
    },
    {
      name: "Jim Green",
      age: 42,
      address: "London No. 1 Lake Park",
    },
    {
      name: "Joe Black",
      age: 32,
      address: "Sidney No. 1 Lake Park",
    },
    {
      name: "Jim Red",
      age: 32,
      address: "London No. 2 Lake Park",
    },
  ];
  displayData = [...this.data];
  maintainGroupData: Array<any> = [];
  totalNum: number = 100;
  totalGroupNum: number = 0;
  infoEmptyRateTip =
    "信息空白率是指主机属性有没有值，属性包括名称/状态/是否为虚拟机/所属应用系统/部署环境/运维负责人/操作系统类型/操作系统版本/操作系统位数/CPU/物理CPU个数/总逻辑CPU核心数/内存/本地磁盘/本地磁盘详情信息/功能类型/主机序列号";
  poweroffUnremovedServerTips = "仅统计物理机";
  @Input() groupPageSize: number = 10;
  groupPageIndex: number = 1;
  @Input() serverPageSize: number = 10;
  serverPageIndex: number = 1;
  @Input() isShowSizeChanger: boolean;
  @Input() isDownload: boolean;
  currentGroupName: string = "";
  reportData: object;
  pageLoading: boolean = false;
  sortGroupName: any;
  sortGroupValue: any;
  sortServerName: any;
  sortServerValue: any;
  groupVaule: Array<any> = [];
  serverListData: Array<any> = [];
  filterTagArray: Array<Object> = [
    { text: "London", value: "London" },
    { text: "Sidney", value: "Sidney" },
  ];
  serverdatasAll: Array<any> = [];
  filterGroupValue: Array<any> = [];
  filterServerValue: Array<any> = [];
  totalServerNum: number = 0;
  allMaintainGroupDetailList: Array<any> = [];

  constructor(
    private sanitizer: DomSanitizer,
    private CmdbService: CmdbService,
    private ReportService: ReportService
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
   * 获取个人服务器主机统计
   * @param value
   */
  getReportByGeneralUser() {
    let url = `reportCenter/getReportByGeneralUser.do`;
    this.pageLoading = true;
    try {
      this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
        if (data.code == "000000") {
          if (!data.data) {
            return (this.pageLoading = false);
          }
          this.reportData = data.data;
          // 总览信息
          this.overviewList.forEach((ele: any) => {
            ele.count = data.data[ele.name];
          });
          this.ReportService.setUpdateTime(data.data["更新时间"]);
          // 各维护组统计
          this.filterGroupArray = Object.keys(data.data["各维护组统计"]).map(
            (ele) => {
              return {
                text: ele,
                value: ele,
              };
            }
          );
          this.getMaintainGroupByFilter();
          this.allMaintainGroupDetailList = [];
          this.filterGroupArray.forEach((ele: any) => {
            this.allMaintainGroupDetailList.push(
              this.getGroupDetail(ele.value)
            );
          });
          // 全部系统已关机未下架主机
          // this.serverdatasAll = this.filterGroupArray.map((ele) => {
          //   return data.data["全部系统已关机未下架主机"][ele["value"]];
          // });
          this.serverdatasAll = data.data["已关机未下架服务器"];
          this.filterTagArray = [];
          this.serverdatasAll.forEach((server) => {
            if (
              !this.filterTagArray.some((ele: any) => {
                return ele.text === server.tagName;
              })
            ) {
              this.filterTagArray.push({
                text: server.tagName,
                value: server.tagName,
              });
            }
          });
          this.getServerListByFilter();
        }
        this.pageLoading = false;
      });
    } catch (err) {
      this.pageLoading = false;
    }
  }
  /**
   * 获取各维护组信息
   */
  getMaintainGroupByFilter(isDownload?: boolean) {
    if (!this.reportData) return;
    let datasFilter = this.filterGroupArray.map((ele) => {
      return this.reportData["各维护组统计"][ele["value"]];
    });
    if (this.filterGroupValue.length !== 0 && !isDownload) {
      datasFilter = datasFilter.filter((ele) => {
        return this.filterGroupValue.indexOf(ele.maintainName) !== -1;
      });
    }
    // 排序
    if (this.sortGroupValue === "ascend") {
      datasFilter.sort((a: any, b: any) => {
        if (this.sortGroupName === "hostNum") {
          a = a[this.sortGroupName] === "/" ? 0 : +a[this.sortGroupName];
          b = b[this.sortGroupName] === "/" ? 0 : +b[this.sortGroupName];
          return a < b ? -1 : 1;
        } else if (
          this.sortGroupName === "virturalRate" ||
          this.sortGroupName === "autoFindRate" ||
          this.sortGroupName === "blankInfoRate"
        ) {
          a =
            a[this.sortGroupName] === "/"
              ? 0
              : +a[this.sortGroupName].substring(
                  0,
                  a[this.sortGroupName].length - 1
                );
          b =
            b[this.sortGroupName] === "/"
              ? 0
              : +b[this.sortGroupName].substring(
                  0,
                  b[this.sortGroupName].length - 1
                );
          return a < b ? -1 : 1;
        } else {
          return a[this.sortGroupName] < b[this.sortGroupName] ? -1 : 1;
        }
      });
    } else if (this.sortGroupValue === "descend") {
      datasFilter.sort((a: any, b: any) => {
        if (this.sortGroupName === "hostNum") {
          a = a[this.sortGroupName] === "/" ? 0 : +a[this.sortGroupName];
          b = b[this.sortGroupName] === "/" ? 0 : +b[this.sortGroupName];
          return a > b ? -1 : 1;
        } else if (
          this.sortGroupName === "virturalRate" ||
          this.sortGroupName === "autoFindRate" ||
          this.sortGroupName === "blankInfoRate"
        ) {
          a =
            a[this.sortGroupName] === "/"
              ? 0
              : +a[this.sortGroupName].substring(
                  0,
                  a[this.sortGroupName].length - 1
                );
          b =
            b[this.sortGroupName] === "/"
              ? 0
              : +b[this.sortGroupName].substring(
                  0,
                  b[this.sortGroupName].length - 1
                );
          return a > b ? -1 : 1;
        } else {
          return a[this.sortGroupName] > b[this.sortGroupName] ? -1 : 1;
        }
      });
    }
    this.maintainGroupData = datasFilter;
    this.totalGroupNum = this.maintainGroupData.length;
    this.currentGroupName = this.filterGroupArray[0]["value"];
  }
  /**
   * 全部系统已关机未下架主机
   */
  getServerListByFilter(isDownload?: boolean) {
    let datasFilter = [...this.serverdatasAll];
    if (this.filterServerValue.length !== 0 && !isDownload) {
      datasFilter = datasFilter.filter((ele) => {
        return this.filterServerValue.indexOf(ele.tagName) !== -1;
      });
    }
    // 排序
    if (this.sortServerValue === "ascend") {
      datasFilter.sort((a: any, b: any) => {
        return a[this.sortServerName] < b[this.sortServerName] ? -1 : 1;
      });
    } else if (this.sortServerValue === "descend") {
      datasFilter.sort((a: any, b: any) => {
        return a[this.sortServerName] > b[this.sortServerName] ? -1 : 1;
      });
    }
    this.serverListData = datasFilter;
    this.totalServerNum = this.serverListData.length;
  }
  /**
   * 各维护组详情
   */
  getGroupDetail(groupName: string) {
    let currentMaintainGroup: Object = this.reportData["维护组详情"][groupName];
    let echartsLinux: any = JSON.parse(JSON.stringify(echartsLinuxVersionData));
    echartsLinux.series[0].name = "主机OS版本统计Top5";
    echartsLinux.yAxis.axisLabel = {
      interval: 0, //横轴信息全部显示
      // formatter: function (val: any) {
      //   //文本标签格式化
      //   return val.length > 10 ? `${val.substring(0, 10)}...` : val;
      // },
    };
    // 主机状态统计
    if (currentMaintainGroup["主机状态占比"]) {
      this.echartsHostStatusRateData.series[0].data[0].value =
        currentMaintainGroup["主机状态占比"]["运行中"] || 0;
      this.echartsHostStatusRateData.series[0].data[1].value =
        currentMaintainGroup["主机状态占比"]["已关机"] || 0;
    }
    this.echartsHostStatusRateData = Object.assign(
      {},
      this.echartsHostStatusRateData
    );
    // 主机类型占比
    if (currentMaintainGroup["主机类型占比"]) {
      this.echartsHostTypeData.series[0].data[0].value =
        currentMaintainGroup["主机类型占比"]["物理机"] || 0;
      this.echartsHostTypeData.series[0].data[1].value =
        currentMaintainGroup["主机类型占比"]["虚拟机"] || 0;
    }
    this.echartsHostTypeData = Object.assign({}, this.echartsHostTypeData);
    // 主机部署环境占比
    if (currentMaintainGroup["主机部署环境分布占比"]) {
      this.echartsHostEnvData.series[0].data[0].value =
        currentMaintainGroup["主机部署环境分布占比"]["生产"] || 0;
      this.echartsHostEnvData.series[0].data[1].value =
        currentMaintainGroup["主机部署环境分布占比"]["灾备"] || 0;
      this.echartsHostEnvData.series[0].data[2].value =
        currentMaintainGroup["主机部署环境分布占比"]["测试"] || 0;
      this.echartsHostEnvData.series[0].data[3].value =
        currentMaintainGroup["主机部署环境分布占比"]["仿真"] || 0;
    }
    this.echartsHostEnvData = Object.assign({}, this.echartsHostEnvData);
    // 主机OS版本统计Top5
    if (currentMaintainGroup["主机OS版本统计Top5"]) {
      let linuxKey = Object.keys(
        currentMaintainGroup["主机OS版本统计Top5"]
      ).sort((a, b) => {
        return (
          currentMaintainGroup["主机OS版本统计Top5"][a] -
          currentMaintainGroup["主机OS版本统计Top5"][b]
        );
      });
      echartsLinux.yAxis.data = linuxKey;
      echartsLinux.series[0].data = linuxKey.map((ele) => {
        return currentMaintainGroup["主机OS版本统计Top5"][ele] || 0;
      });
      echartsLinux = Object.assign({}, echartsLinux);
    }
    return {
      groupName: groupName,
      echartsHostStatusRateData: JSON.parse(
        JSON.stringify(this.echartsHostStatusRateData)
      ),
      echartsHostTypeData: JSON.parse(JSON.stringify(this.echartsHostTypeData)),
      echartsHostEnvData: JSON.parse(JSON.stringify(this.echartsHostEnvData)),
      echartsLinuxVersionData: echartsLinux,
    };
  }
  filterGroupChange(value: string[]): void {
    this.filterGroupValue = value;
    this.getMaintainGroupByFilter();
  }
  filterServerChange(value: string[]): void {
    this.filterServerValue = value;
    this.getServerListByFilter();
  }

  sortGroupChange(sorts: object): void {
    this.sortGroupName = sorts["key"];
    this.sortGroupValue = sorts["value"];
    this.getMaintainGroupByFilter();
  }
  sortServerChange(sorts: object): void {
    this.sortServerName = sorts["key"];
    this.sortServerValue = sorts["value"];
    this.getServerListByFilter();
  }
  pageGroupIndexChange() {
    // this.getMaintainGroupByFilter()
  }
  pageGroupSizeChange() {
    this.groupPageIndex = 1;
    this.getMaintainGroupByFilter();
  }
  pageServerIndexChange() {
    // this.getServerListByFilter()
  }
  pageServerSizeChange() {
    this.serverPageIndex = 1;
    this.getServerListByFilter();
  }

  // 查看当前维护组详情
  toGroupDetail(row: any) {
    this.currentGroupName = row.maintainName;
  }

  // 下架服务器
  removeServer() {}
}
