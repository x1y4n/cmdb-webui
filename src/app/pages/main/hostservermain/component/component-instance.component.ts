import { Component,  OnInit,Input, Output, EventEmitter} from "@angular/core";
import { Observable } from "rxjs/Observable";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { CmdbService } from "../../../../core/service/cmdb-service.service";

registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

import { componentList } from "./data";
@Component({
  selector: "component-instance",
  templateUrl: "./../view/component-instance.component.html",
  styleUrls: ["component-instance.css"],
})
export class ComponentInstanceComponent implements OnInit {
  constructor(private CmdbService: CmdbService) {}
  displayData: Array<any> = componentList.data;
  pageSize: number = 10;
  pageIndex: number = 1;
  totalNum: number = 0;
  sortName: string = "";
  sortValue: string = "";
  @Output() nzSelectedIndexEvent = new EventEmitter<number>();
  @Input() nodeInfo: Object={}
  ngOnInit() {}

  initFilterData() {}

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
    this.nzSelectedIndexEvent.emit(3)
  }
}
