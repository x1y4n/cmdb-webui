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
  constructor(private CmdbService: CmdbService) {}
  dataListAll: Array<any> = [];
  displayData: Array<any> = [];
  pageSize: number = 10;
  pageIndex: number = 1;
  totalNum: number = 0;
  sortName: string = "";
  sortValue: string = "";
  keyword: string = "";
  @Output() nzSelectedIndexEvent = new EventEmitter<number>();
  @Input() nodeInfo: Object = {};
  ngOnInit() {}

  ngOnChanges(changes: SimpleChanges) {
    const nodeInfoChange: SimpleChange = changes["nodeInfo"];
    if (nodeInfoChange && this.nodeInfo["objType"] === "component" && this.nodeInfo["id"]) {
      this.getInsByComponentID();
    }
  }
  // 获取当前组件的组件实例
  getInsByComponentID() {
    let url = `businessTopo/getInsByComponentID.do?componentId=${this.nodeInfo["id"]}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.dataListAll = data.data;
        this.initFilterData();
      } else {
        toastr["error"](data.message);
      }
    });
  }
  initFilterData() {
    let filterData = [...this.dataListAll];
    if (this.keyword) {
      filterData = filterData.filter((ele) => {
        return (
          ele.name &&
          ele.name.toLowerCase().indexOf(this.keyword.toLowerCase()) !== -1
        );
      });
    }
    if (this.sortValue === "ascend") {
      filterData.sort((a: any, b: any) => {
        return a[this.sortName] < b[this.sortName] ? -1 : 1;
      });
    } else if (this.sortValue === "descend") {
      filterData.sort((a: any, b: any) => {
        return a[this.sortName] > b[this.sortName] ? -1 : 1;
      });
    }
    this.totalNum = filterData.length;
    this.displayData = filterData
  }

  onSearch() {
    this.initFilterData();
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
