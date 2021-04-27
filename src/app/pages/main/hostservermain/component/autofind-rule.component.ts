import {
  Component,
  OnInit,
  Input,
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

import { ruleRes } from "./data";
@Component({
  selector: "autofind-rule",
  templateUrl: "./../view/autofind-rule.component.html",
  styleUrls: ["autofind-rule.css"],
})
export class AutoFindRuleComponent implements OnInit, OnChanges {
  constructor(private CmdbService: CmdbService) {}
  dataListAll: Array<any> = [];
  displayData: Array<any> = [];
  pageSize: number = 10;
  pageIndex: number = 1;
  totalNum: number = 0;
  sortName: string = "";
  sortValue: string = "";
  keyword: string = "";
  allChecked = false;
  indeterminate = false;
  @Input() nodeInfo: Object = {};
  ngOnInit() {}

  ngOnChanges(changes: SimpleChanges) {
    const nodeInfoChange: SimpleChange = changes["nodeInfo"];
    if (nodeInfoChange && this.nodeInfo["objType"] === "component") {
      this.getFindRuleByComponentID();
    }
  }
  // 获取当前组件的组件实例
  getFindRuleByComponentID() {
    let url = `businessTopo/getFindRuleByComponentID.do?componentId=${this.nodeInfo["id"]}`;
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
    this.displayData = this.dataListAll.slice(
      this.pageSize * (this.pageIndex - 1),
      this.pageSize * this.pageIndex
    );
  }
  onSearch() {
    this.initFilterData();
  }

  refreshStatus(): void {
    const allChecked = this.displayData.filter(value => !value.disabled).every(value => value.checked === true);
    const allUnChecked = this.displayData.filter(value => !value.disabled).every(value => !value.checked);
    this.allChecked = allChecked;
    this.indeterminate = (!allChecked) && (!allUnChecked);
  }

  checkAll(value: boolean): void {
    this.displayData.forEach(data => {
      if (!data.disabled) {
        data.checked = value;
      }
    });
    this.refreshStatus();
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
  visible: boolean = false
  close(){
    
  }
  /**
   * 新增规则
   */
   toAddRule() {

   }
  /**
   * 编辑规则
   */
  editRule(row: object) {}

  /**
   * 克隆规则
   */
  cloneRule(row: object) {}
  /**
   * 移除规则
   */
  deleteRule(row: object) {}


  /**
   * 批量删除规则
   */
   batchDeleteRule() {}
}
