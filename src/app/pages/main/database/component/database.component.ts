import {
  Component,
  OnInit,
  AfterViewInit,
  EventEmitter,
  Input,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { NzMessageService, NzTreeNode, UploadFile } from "ng-zorro-antd";
import { Observable } from "rxjs/Observable";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { UUID } from "angular2-uuid";
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

@Component({
  selector: "database",
  templateUrl: "./../view/database.component.html",
  styleUrls: ["./style.css"],
})
export class DatabaseComponent implements OnInit, AfterViewInit {
  constructor(
    private router: Router,
    private CmdbService: CmdbService,
    private route: ActivatedRoute,
    private msg: NzMessageService
  ) {}
  @Input()
  //页面的高度自适应
  pageHeight: number;
  filterList: Array<any> = [
    {
      prop: "keyword",
      name: "自定义搜索",
      labelpleaceHolder: "请输入IP或其他关键字查询",
      pleaceHolder: "请输入IP或其他关键字查询，多IP请用英文逗号分隔",
    },
    {
      prop: "mappedip",
      name: "实际IP",
      labelpleaceHolder: "多IP请用英文逗号分隔",
      // pleaceHolder: '多IP请用英文逗号分隔，若搜索IP范围："172.192.80.112-177"',
      pleaceHolder: "多IP请用英文逗号分隔",
    },
    {
      prop: "extip",
      name: "映射IP",
      labelpleaceHolder: "多IP请用英文逗号分隔",
      // pleaceHolder: '多IP请用英文逗号分隔，若搜索IP范围："10.48.0.8-16"',
      pleaceHolder: "多IP请用英文逗号分隔",
    },
  ];
  filter: any = {
    keyword: "",
    mappedip: "",
    extip: "",
  };
  columnList: Array<any> = [
    { prop: "natName", name: "名称", nzShowSort: true },
    { prop: "mappedip", name: "实际IP" },
    { prop: "mappedport", name: "实际端口" },
    { prop: "extip", name: "映射IP" },
    { prop: "extport", name: "映射端口" },
    { prop: "type", name: "类型" },
  ];
  pageIndex = 1;
  pageSize = 20;
  total = 1;
  dataList: any = [];
  loading = false;
  // sortValue: any = null;
  // sortName: any = null;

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
    this.searchData(true);
    // this.getDetail({ operationID: 134 });
  }
  sort(sort: { key: string; value: string }): void {
    this.filter.sortValue = sort.value == "descend" ? "Desc" : "Asc";
    this.filter.sortName = sort.key;
    this.searchData();
  }
  // 获取列表
  searchData(reset: boolean = false) {
    this.loading = true;
    if (reset) {
      this.pageIndex = 1;
    }
    const that = this;
    let url = "warehouse/getNatNatMappingByQuery.do";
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
        console.log(this.dataList);
        this.total = data.data.total;
      } else {
        toastr["warning"](data["message"]);
      }
    });
  }
  resetFilter() {
    this.filter = {
      keyword: "",
      mappedip: "",
      extip: "",
      sortValue: this.filter.sortValue,
      sortName: this.filter.sortName,
    };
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
