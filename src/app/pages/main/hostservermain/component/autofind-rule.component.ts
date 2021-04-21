import { Component, OnInit, Input } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { registerLocaleData } from '@angular/common';
import zh from '@angular/common/locales/zh';
import { CmdbService } from '../../../../core/service/cmdb-service.service';

registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

import { ruleRes } from "./data";
@Component({
  selector: 'autofind-rule',
  templateUrl: './../view/autofind-rule.component.html',
  styleUrls: ['autofind-rule.css']
})

export class AutoFindRuleComponent implements OnInit {
  constructor( private CmdbService: CmdbService) {}
  displayData: Array<any> = ruleRes.data;
  pageSize: number = 10;
  pageIndex: number = 1;
  totalNum: number = 0;
  sortName: string = "";
  sortValue: string = "";
  @Input() nodeInfo: Object={}
  ngOnInit(){
    
  }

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
   * 编辑规则
   */
   editRule(row: object) {

   }

   /**
    * 克隆规则
    */
   cloneRule(row: object) {

   }
   /**
    * 移除规则
    */
    deleteRule(row: object){

    }
}