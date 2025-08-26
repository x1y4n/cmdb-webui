import { Component, OnInit, AfterViewInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { HttpClient, HttpRequest, HttpResponse } from "@angular/common/http";
import { NzMessageService, UploadFile } from "ng-zorro-antd";
import { Observable } from "rxjs/Observable";
import * as FileSaver from "file-saver";
import { CmdbService } from "../../../../core/service/cmdb-service.service";

import { DomSanitizer } from "@angular/platform-browser";

import * as XLSX from "xlsx";
import { FormBuilder, FormGroup, FormControl } from "@angular/forms";

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({
  selector: "maintaingroup-main",
  templateUrl: "./../view/maintaingroup-main.component.html",
  styleUrls: ["./style.css"],
})
export class MaintaingroupMainComponent implements OnInit {
  constructor(
    private router: Router,
    private fb: FormBuilder,
    private CmdbService: CmdbService,
    private sanitizer: DomSanitizer
  ) {}

  userName: String = this.CmdbService.getUserName();
  //页面的高度自适应
  pageHeight: number;
  pageWeight: Number;

  filter: any = {
    keyword: "",
    maintainState: "使用中",
  };
  filterList: Array<any> = [
    {
      prop: "appSystemList",
      name: "所属应用系统",
      type: "select",
      url: "maintainGroup/getAllAppSystemBykey.do?keyword=",
      dic: [],
      props: { value: "ID", label: "Name" },
      nzMode: "multiple",
    },
    {
      prop: "groupManagerIDList",
      name: "主岗维护人员",
      type: "select",
      props: { value: "id", label: "username" },
      nzMode: "multiple",
    },
    {
      prop: "groupMemberIDList",
      name: "备岗维护人员",
      type: "select",
      props: { value: "id", label: "username" },
      nzMode: "multiple",
    },
    {
      prop: "appSystemLevel",
      name: "系统级别",
      type: "select",
      dic: [],
      url: "maintainGroup/getAppSystemLevel.do",
    },
    {
      prop: "appSystemState",
      name: "系统状态",
      type: "select",
      dic: [],
      url: "maintainGroup/getAppSystemState.do",
    },
    {
      prop: "maintainState",
      name: "维护组状态",
      type: "select",
      dic: [],
      url: "maintainGroup/getMaintainState.do",
    },
    {
      prop: "reviewUserIDList",
      name: "其他授权人员",
      type: "select",
      props: { value: "id", label: "username" },
      nzMode: "multiple",
    },
    {
      prop: "organizationID",
      name: "所属行政组",
      type: "select",
      url: "instance/queryInstance.do?moduleID=172&pageSize=100&pageNum=1",
      props: { value: "ID", label: "名称" },
      dic: [],
    },
  ];
  columnList: Array<any> = [
    {
      prop: "groupName",
      name: "维护组名称",
      nzShowSort: true,
      width: "300px",
      nzLeft: "0",
    },
    {
      prop: "label",
      name: "所属应用系统",
      nzShowSort: true,
      width: "150px",
      nzLeft: "300px",
    },
    {
      prop: "groupManagerTrueName",
      name: "主岗维护人员",
      width: "150px",
    },
    { prop: "maintainGroupMemberNames", name: "备岗维护人员", width: "150px" },
    {
      prop: "appSystemLevel",
      name: "系统级别",
      width: "150px",
      nzShowSort: true,
    },
    {
      prop: "appSystemState",
      name: "系统状态",
      width: "180px",
      nzShowSort: true,
    },
    { prop: "reviewUserNames", name: "其他授权人员" },
    { prop: "organizationName", name: "所属行政组", nzShowSort: true },
    { prop: "lastModifyTime", name: "更新时间", nzShowSort: true },
    {
      prop: "lastModifyUser",
      name: "更新人",
    },
    {
      prop: "createTime",
      name: "创建时间",
      nzShowSort: true,
    },
    {
      prop: "maintainState",
      name: "维护组状态",
      formatter: (row: any) => {
        let html = `<span class='status ${
          row === "使用中" ? "status1" : "status2"
        }'>${row}</span>`;
        return this.sanitizer.bypassSecurityTrustHtml(html);
      },
    },
  ];
  pageIndex = 1;
  pageSize = 20;
  total = 1;
  dataList: any = [];
  loading = false;
  sortValue: any = null;
  sortName: any = null;
  ngOnInit() {
    // 获取维护组数据
    this.pageHeight = document.documentElement.clientHeight - 110;
    this.pageWeight = document.documentElement.clientWidth - 226;
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        this.pageWeight = document.documentElement.clientWidth - 226;
      });
    this.getDIC();

    this.getUser();
    this.searchData(true);
  }
  // 获取搜索条件
  getDIC() {
    this.filterList.forEach((res) => {
      if (res.url) {
        this.CmdbService.getDataByFullUrl(res.url).subscribe(
          ({ code, data }) => {
            if (code === "000000") {
              res.dic = data.resultSet || data;
            }
          }
        );
      }
    });
  }
  // 获取人员
  userList: any = [];
  getUser() {
    this.CmdbService.getDataByFullUrl(
      "user/getAllUserBykey.do?keyword="
    ).subscribe(({ code, data }) => {
      if (code === "000000") {
        this.userList = data;
      }
    });
  }

  // 下线 / 删除
  offlineMaintainGroup(e: any, row: any,api:string) {
    e.stopPropagation();
    this.CmdbService.getDataByFullUrl(
      `maintainGroup/${api}.do?maintainGroupID=${row.maintainGroupID}`
    ).subscribe(({ code, data, message }) => {
      if (code === "000000") {
        toastr["success"](message||'操作成功');
        this.searchData();
      } else {
        toastr["error"](message||'操作失败');
      }
    });
  }
  resetFilter() {
    this.filter = {
      keyword: this.filter.keyword,
    };
  }
  addMaintenance(
    e: any,
    row: { [x: string]: null; maintainGroupID: any },
    type: any
  ) {
    e.stopPropagation();
    //0 新增 1编辑 2查看
    if (type === 2) {
      if (row["groupDescription"]) {
        this.CmdbService.getDataByFullUrl(
          `maintainGroup/updateGroupDescription.do?maintainGroupID=${row.maintainGroupID}`
        ).subscribe((data) => {
          row["groupDescription"] = null;

          window.open(
            `#/main/maintaingroup-main-add/${row.maintainGroupID || -1}/${type}`
          );
        });
      } else {
        window.open(
          `#/main/maintaingroup-main-add/${row.maintainGroupID || -1}/${type}`
        );
      }
    } else {
      this.router.navigate([
        "/main/maintaingroup-main-add",
        row.maintainGroupID || -1,
        type,
      ]);
    }
  }
  // 查看资源
  viewResources(e: any, row: { [x: string]: any }) {
    e.stopPropagation();

    window.open(`#/main/hostserver-main/${row["maintainGroupID"]}`, "_blank");
  }
  sort(sort: { key: string; value: string }): void {
    console.log(sort);
    this.sortName = sort.key;
    this.sortValue =
      sort.value === "ascend"
        ? "asc"
        : sort.value === "descend"
        ? "desc"
        : null;
    this.searchData();
  }
  // 获取列表
  searchData(reset: boolean = false) {
    this.loading = true;
    if (reset) {
      this.pageIndex = 1;
    }
    const that = this;

    let url = "maintainGroup/getMaintainGroupByQuery.do";
    let params = {
      pageNum: this.pageIndex,
      pageSize: this.pageSize,
      selective: {
        ...this.filter,
        appSystemIDList: this.filter.appSystemList
          ? this.filter.appSystemList.map((res: { ID: any }) => res.ID)
          : [],
        labelList: this.filter.appSystemList
          ? this.filter.appSystemList.map((res: { Name: any }) => res.Name)
          : [],
        sortValue: this.sortValue,
        sortName: this.sortName,
      },
    };
    console.log(params);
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

  // 自定义表头
  visible: boolean;
  clickMe() {
    this.visible = false;
  }
  checkedList: any = this.columnList.map((res) => res.prop);
  newColumnList = this.columnList;
  changeChecked(value: any) {
    this.checkedList = value;
    this.newColumnList = this.columnList.filter((res) =>
      value.includes(res.prop)
    );
  }
}
