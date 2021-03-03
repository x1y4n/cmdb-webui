import { Component, OnInit } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";
import { ConfigService } from "../config.service";

@Component({
  selector: "configmodify-report",
  templateUrl: "./../view/configmodify-report.component.html",
  styleUrls: ["./configmodify-report.css"],
})
export class ConfigmodifyReportComponent implements OnInit {
  pageHeight: number;
  taskKeyword: string = "";
  filterGroupArray: Array<Object> = [
    { text: "London", value: "London" },
    { text: "Sidney", value: "Sidney" },
  ];
  data = [
    {
      name: "John Brown",
      age: 32,
      address: "New York No. 1 Lake Park",
      status: 0,
    },
    {
      name: "Jim Green",
      age: 42,
      address: "London No. 1 Lake Park",
      status: 0,
    },
    {
      name: "Joe Black",
      age: 32,
      address: "Sidney No. 1 Lake Park",
      status: 1,
    },
    {
      name: "Jim Red",
      age: 32,
      address: "London No. 2 Lake Park",
      status: 0,
    },
  ];
  displayData = [...this.data];
  totalNum: number = 100;

  constructor(
    private sanitizer: DomSanitizer,
    private route: ActivatedRoute,
    private router: Router,
    private configService: ConfigService
  ) {}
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

  // 新建任务
  addTask() {
    this.configService.setListInfo(false);
  }
  // 关键词搜索
  taskSearch() {}
  // 删除当前行数据
  deleteRow(i: string): void {}
}
