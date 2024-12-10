import {
  Component,
  OnInit,
  AfterViewInit,
  EventEmitter,
  Input,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
// import { HttpClient, HttpRequest, HttpResponse } from "@angular/common/http";
import { NzMessageService, NzTreeNode, UploadFile } from "ng-zorro-antd";
import { Observable } from "rxjs/Observable";
// import * as FileSaver from "file-saver";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
// import * as XLSX from "xlsx";
import { FormBuilder, FormGroup, FormControl } from "@angular/forms";
import * as differenceInDays from "date-fns/difference_in_days";
import * as setHours from "date-fns/set_hours";
import { UUID } from "angular2-uuid";
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

@Component({
  selector: "operational-audit",
  templateUrl: "./../view/operational-audit.component.html",
  styleUrls: ["./style.css"],
})
export class OperationalAuditComponent implements OnInit, AfterViewInit {
  constructor(
    private router: Router,
    private fb: FormBuilder,
    private CmdbService: CmdbService,
    private route: ActivatedRoute,
    private msg: NzMessageService
  ) {}
  @Input()
  //页面的高度自适应
  pageHeight: number;

  filter: any = {
    dateRange: [
      new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
      new Date(),
    ],
    keyword: "",
  };
  columnList: Array<any> = [
    { prop: "operationID", name: "编号", nzShowSort: true, width: "80px" },
    { prop: "time", name: "操作时间", nzShowSort: true, width: "150px" },
    { prop: "userName", name: "操作用户", nzShowSort: true, width: "150px" },
    { prop: "type", name: "操作类型", width: "150px" },
    { prop: "maintaingroupName", name: "操作维护组", width: "150px" },
    { prop: "operationName", name: "操作对象", width: "180px" },
    { prop: "oldValue", name: "原值" },
    { prop: "newValue", name: "现值" },
  ];
  pageIndex = 1;
  pageSize = 20;
  total = 1;
  dataList: any = [];
  loading = false;
  sortValue: any = null;
  sortKey: any = null;

  // modal
  isVisible: boolean = false;

  ngOnInit() {
    this.init();
    this.pageHeight = document.documentElement.clientHeight - 110;
    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
      });
  }

  clearKeyword(name: any) {
    this.filter[name] = "";
  }
  // 初始化操作
  init() {
    this.getOperationLogTypeList();
    this.getMaintainGroupByUser();
    // this.searchData();
    this.onTimeChange([
      new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
      new Date(),
    ]);
    this.searchData(true);
    // this.getDetail({ operationID: 134 });
  }
  sort(sort: { key: string; value: string }): void {
    this.filter.sortValue = sort.value == "descend" ? "Desc" : "Asc";
    this.filter.sortName = sort.key;
    this.searchData();
  }

  onTimeChange(result: Array<any>): void {
    if (!result || result.length === 0) {
      this.filter.time = "";
      this.filter.endtime = "";
    } else {
      this.filter.time = this.formatDateTime(result[0]);
      this.filter.endtime = this.formatDateTime(result[1]);
    }
    // this.searchData(true);
  }
  formatDateTime(date: any) {
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? "0" + m : m;
    var d = date.getDate();
    d = d < 10 ? "0" + d : d;
    var h = date.getHours();
    h = h < 10 ? "0" + h : h;
    var minute = date.getMinutes();
    minute = minute < 10 ? "0" + minute : minute;
    var second = date.getSeconds();
    second = second < 10 ? "0" + second : second;
    return y + "-" + m + "-" + d + " " + h + ":" + minute + ":" + second;
  }
  // 获取列表
  searchData(reset: boolean = false) {
    this.loading = true;
    if (reset) {
      this.pageIndex = 1;
    }
    const that = this;
    let url = "operationlog/getOperationLogByQuery.do";
    let params = {
      pageNum: this.pageIndex,
      pageSize: this.pageSize,
      selective: this.filter,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      this.loading = false;
      if (data["code"] == "000000") {
        this.dataList = data.data.list;
        this.total = data.data.total;
      } else {
        toastr["warning"](data["message"]);
      }
    });
  }
  resetFilter() {
    let date = [
      new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
      new Date(),
    ];
    this.filter = {
      dateRange: date,
      userName: "",
      maintaingroupId: null,
      type: null,
      keyword: this.filter.keyword,
    };
    this.onTimeChange(date);
  }
  download(row: any) {
    let url = `instance/downloadFileSuccess2.do?filePath=${row.newValue}`;
    window.open(config.webServer + url);
  }
  // 获取详情
  detailInfo: any = {};
  statusColor: any = {
    add: { name: "新增", color: "#00A950" },
    del: { name: "删除", color: "#D81E06" },
    modify: { name: "名称变更", color: "#0079FE" },
    occupied: { name: "待补全", color: "#F6B836" },
    addoccupied: { name: "待补全", color: "#F6B836" },
  };
  getDetail(row: any) {
    // this.isVisible = true;
    // this.detailInfo = row;
    this.CmdbService.getDataByFullUrl(
      `operationlog/getOperationLogbyId.do?id=${row.operationID}`
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        this.isVisible = true;
        this.detailInfo = data.data;
        if (
          this.detailInfo.operationName === "从统一架构同步架构拓扑" ||
          this.detailInfo.operationName === "调整拓扑归属"
        ) {
          let before = data.data.oldValue;
          let after = data.data.newValue;
          this.detailInfo.before =
            before !== "[]"
              ? [new NzTreeNode(this.getChildren(JSON.parse(before))[0])]
              : [];
          this.detailInfo.after =
            after !== "[]"
              ? [new NzTreeNode(this.getChildren(JSON.parse(after))[0])]
              : [];
          if (this.detailInfo.operationName === "调整拓扑归属") {
            this.detailInfo.host = JSON.parse(data.data.host);
          }
        } else if (this.detailInfo.operationName === "划分资源") {
          let format = (list: { [x: string]: any }) => {
            return Object.keys(list).map((res) => {
              return { name: res, data: list[res] };
            });
          };
          this.detailInfo.oldValue = JSON.parse(data.data.oldValue);
          this.detailInfo.newValue = JSON.parse(data.data.newValue);
          this.detailInfo.before = format(this.detailInfo.oldValue);
          this.detailInfo.after = format(this.detailInfo.newValue);
        }
      } else {
        toastr["warning"](data["message"]);
      }
    });
  }
  // 处理节点和组件层级
  getChildren(list: any) {
    if (!list) return;
    return list.map(
      (res: {
        ipitems: any;
        Name: any;
        vertexAndCountHostList: any;
        items: any;
        name: any;
        componentAndCountHostList: any;
      }) => {
        let children_list: string | any[] = [];
        if (res.items) {
          children_list = this.getChildren(res.items);
        } else if (res.vertexAndCountHostList) {
          children_list = this.getChildren(res.vertexAndCountHostList);
        } else if (res.componentAndCountHostList) {
          children_list = this.getChildren(res.componentAndCountHostList);
        } else if (res.ipitems) {
          children_list = this.getChildren(res.ipitems);
        }

        return {
          ...res,
          title: res.name || res.Name,
          key: UUID.UUID(),
          children: children_list,
          isLeaf: !children_list || children_list.length === 0,
        };
      }
    );
  }
  handleCancel(): void {
    this.isVisible = false;
  }
  // 获取日志类别
  typeList: any = [];
  getOperationLogTypeList() {
    this.CmdbService.getDataByFullUrl(
      ` operationlog/getOperationLogTypeList.do`
    ).subscribe((data) => {
      this.loading = false;
      if (data["code"] == "000000") {
        this.typeList = data.data;
      } else {
        toastr["warning"](data["message"]);
      }
    });
  }
  // 获取维护组列表
  maintaingrouplist: any = [];
  getMaintainGroupByUser() {
    let url = "maintainGroupMember/getMaintainGroupByUser.do";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000" && data.data) {
        this.maintaingrouplist = data.data;
      }
    });
  }
  ngAfterViewInit() {
    this.setScrollTop();
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.setScrollTop();
      });
  }
  setScrollTop() {
    if ($("#scrollTop").width() > 950) {
      $("#scrollTop").css("overflow", "hidden");
    } else {
      $("#scrollTop").css("overflow-x", "scroll");
    }
  }
}
