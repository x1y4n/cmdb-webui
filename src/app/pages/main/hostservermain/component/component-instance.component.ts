import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChange,
  SimpleChanges,
} from "@angular/core";
import { Observable } from "rxjs/Observable";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { HostService } from "../host-service";

registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({
  selector: "component-instance",
  templateUrl: "./../view/component-instance.component.html",
  styleUrls: ["component-instance.css"],
})
export class ComponentInstanceComponent implements OnChanges, OnInit {
  constructor(private CmdbService: CmdbService, private HostService: HostService) {}
  dataListAll: Array<any> = [];
  displayData: Array<any> = [];
  pageSize: number = 10;
  pageIndex: number = 1;
  totalNum: number = 0;
  allChecked = false;
  indeterminate = false;
  sortName: string = "";
  sortValue: string = "";
  keyword: string = "";
  @Output() nzSelectedIndexEvent = new EventEmitter<number>();
  @Input() nodeInfo: Object = {};
  tableLoading: boolean = false;
  //页面的高度自适应
  pageHeight: number;
  ngOnInit() {
  // 获取维护组数据
  this.pageHeight = document.documentElement.clientHeight;
  Observable.fromEvent(window, "resize")
    .debounceTime(100) // 以免频繁处理
    .subscribe((event) => {
      // 这里处理页面变化时的操作
      this.pageHeight = document.documentElement.clientHeight;
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    const nodeInfoChange: SimpleChange = changes["nodeInfo"];
    if (
      nodeInfoChange &&
      this.nodeInfo["objType"] === "component" &&
      this.nodeInfo["id"]
    ) {
      this.keyword = ''
      this.pageIndex = 1
      setTimeout(() => {
        this.getInsByComponentID();
      }, 1000);
    }
  }
  // 获取当前组件的组件实例
  getInsByComponentID() {
    this.tableLoading = true;
    this.displayData = [];
    let url = `businessTopo/getInsByComponentID.do?componentId=${this.nodeInfo["id"]}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        const findRules: Array<object> =  this.HostService.getFindRules()
        this.dataListAll = data.data.map((ele:Object) => {
          let ruleInstance: object = {}
          ruleInstance = findRules.find((rule: object) =>{
            return rule['id'] === ele['ruleId']
          })
          ele['ruleName'] = ruleInstance['name']
          return ele
        })
        this.initFilterData();
      } else {
        toastr["error"](data.message);
      }
      this.tableLoading = false;
    });
  }
  filterData: Array<any> = [];
  initFilterData() {
    this.filterData = [...this.dataListAll];
    if (this.keyword) {
      this.filterData = this.filterData.filter((ele) => {
        return (
          ele.instanceName &&
          ele.instanceName.toLowerCase().indexOf(this.keyword.toLowerCase()) !==
            -1
        );
      });
    }
    if (this.sortValue === "ascend") {
      this.filterData.sort((a: any, b: any) => {
        return a[this.sortName] < b[this.sortName] ? -1 : 1;
      });
    } else if (this.sortValue === "descend") {
      this.filterData.sort((a: any, b: any) => {
        return a[this.sortName] > b[this.sortName] ? -1 : 1;
      });
    }
    this.totalNum = this.filterData.length;
    this.displayData = this.filterData.slice(
      this.pageSize * (this.pageIndex - 1),
      this.pageSize * this.pageIndex
    );
    this.refreshStatus();
  }

  onSearch() {
    this.pageIndex = 1;
    this.initFilterData();
  }
  refreshStatus(): void {
    const allChecked =
      this.displayData
        .filter((value) => !value.disabled)
        .every((value) => value.checked === true) &&
      this.displayData.length !== 0;
    const allUnChecked = this.filterData
      .filter((value) => !value.disabled)
      .every((value) => !value.checked);
    this.allChecked = allChecked;
    this.indeterminate = !allChecked && !allUnChecked;
  }

  clearKeyword() {
    this.keyword = "";
  }

  sortChange(sorts: object): void {
    this.sortName = sorts["key"];
    this.sortValue = sorts["value"];
    this.initFilterData();
  }

  pageSizeChange() {
    this.pageIndex = 1;
    this.initFilterData();
  }
  pageIndexChange() {
    this.initFilterData();
  }

  /**
   * 跳转进程发现页面
   */
  goAutofindRule() {
    this.nzSelectedIndexEvent.emit(3);
  }
}
