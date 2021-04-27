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
import { Observer } from "rxjs/Observer";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";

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
  constructor(private CmdbService: CmdbService, private fb: FormBuilder) {
    this.validateForm = this.fb.group({
      name: ["", [Validators.required], [this.nameValidator]],
      componentInstancePrefixName: [
        "",
        [Validators.required],
        [this.nameValidator],
      ],
      comments: [""],
    });
  }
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
  ruleCharacteristicList: Array<any> = [];
  characteristicKeyList: Array<any> = [
    "进程名称",
    "进程命令行",
    "进程参数",
    "端口",
    "工作路径",
    "安装路径",
    "配置文件名",
    "可执行文件名",
    "可执行二进制文件路径",
  ];
  comparatorList: Array<any> = ["等于", "不等于", "包含", "正则匹配"];
  @Input() nodeInfo: Object = {};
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
    this.displayData = filterData.slice(
      this.pageSize * (this.pageIndex - 1),
      this.pageSize * this.pageIndex
    );
  }
  onSearch() {
    this.initFilterData();
  }

  refreshStatus(): void {
    const allChecked = this.displayData
      .filter((value) => !value.disabled)
      .every((value) => value.checked === true);
    const allUnChecked = this.displayData
      .filter((value) => !value.disabled)
      .every((value) => !value.checked);
    this.allChecked = allChecked;
    this.indeterminate = !allChecked && !allUnChecked;
  }

  checkAll(value: boolean): void {
    this.displayData.forEach((data) => {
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
  visible: boolean = false;
  close() {}
  /**
   * 新增规则
   */
  wait: any;
  layerIndex: number = -1;
  toAddRule() {
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.operationType = 1;
    this.ruleCharacteristicList = [
      {
        CharacteristicKey: this.characteristicKeyList[0],
        CharacteristicValue: "",
        Comparator: this.comparatorList[0],
      },
    ];
    this.showLayer();
  }
  /**
   * 编辑规则
   */
  currentRow: Object = {};
  editRule(row: object) {
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.operationType = 2;
    this.currentRow = row;
    this.validateForm.patchValue({
      name: row["name"],
      componentInstancePrefixName: row["componentInstancePrefixName"],
      comments: row["comments"],
    });
    this.ruleCharacteristicList = row["ruleCharacteristics"];
    this.showLayer();
  }
  /**
   * 克隆规则
   */
  cloneRule(row: object) {
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.operationType = 3;
    this.ruleCharacteristicList = [
      {
        CharacteristicKey: this.characteristicKeyList[0],
        CharacteristicValue: "",
        Comparator: this.comparatorList[0],
      },
    ];
    this.showLayer();
  }
  // 弹窗
  showLayer() {
    const that = this;
    setTimeout(() => {
      this.layerIndex = layer.open({
        type: 1,
        title: [
          this.operationType === 1
            ? "新建发现规则"
            : this.operationType === 2
            ? "编辑发现规则"
            : "删除发现规则",
          "text-align: left;font-size: 18px;font-weight: 600",
        ],
        content: $(`#drawer`),
        area: ["650px", this.pageHeight + "px"],
        shade: 0,
        maxmin: false,
        moveOut: true,
        offset: "r",
        zIndex: layer.zIndex,
        success: function (layero: any) {
          layer.setTop(layero);
          layer.close(that.wait);
        },
        end: function () {
          //右上角关闭回调
          layer.close(that.wait);
        },
      });
    }, 500);
  }

  validateForm: FormGroup;
  nameValidator = (control: FormControl) =>
    Observable.create((observer: Observer<ValidationErrors>) => {
      if (!control.value) {
        observer.next({ expty: true });
      } else if (control.value.length > 256) {
        observer.next({ maxLength: true });
      } else {
        observer.next(null);
      }
      observer.complete();
    });

  descriptionValidator = (control: FormControl) =>
    Observable.create((observer: Observer<ValidationErrors>) => {
      if (control.value && control.value.length > 256) {
        observer.next({ maxLength: true });
      } else {
        observer.next(null);
      }
      observer.complete();
    });
  /**
   * 重置新建表单
   */
  resetForm(): void {
    layer.close(this.layerIndex);
    this.validateForm.reset();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsPristine();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  }

  // 添加表格行
  addRow() {
    this.ruleCharacteristicList = [
      ...this.ruleCharacteristicList,
      {
        CharacteristicKey: this.characteristicKeyList[0],
        CharacteristicValue: "",
        Comparator: this.comparatorList[0],
      },
    ];
    console.log(this.ruleCharacteristicList);
  }
  // 删除表格行
  deleteRow(row: any, index: number) {
    this.ruleCharacteristicList = this.ruleCharacteristicList.filter(
      (ele, i) => {
        return index !== i;
      }
    );
  }

  // 新建/编辑表单
  submitForm = ($event: any) => {
    $event.preventDefault();
    this.operationType === 2 ? this.updateFindRule() : this.addFindRule();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsDirty();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  };
  operationType: number = 1; // 1 新增； 2 编辑； 3 克隆
  /**
   * 新增
   */
  addFindRule() {
    const {
      name,
      componentInstancePrefixName,
      comments,
    } = this.validateForm.value;
    let url = `businessTopo/addFindRule.do?componentId=${
      this.nodeInfo["id"]
    }&name=${name}&componentInstancePrefixName=${componentInstancePrefixName}&comments=${comments}&ruleCharacteristic=${JSON.stringify(
      this.ruleCharacteristicList
    )}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        toastr["success"](`${this.operationType === 1 ? "新增" : "编辑"}成功`);
        this.resetForm();
        this.getFindRuleByComponentID();
      } else {
        toastr["error"](data.message);
      }
    });
  }
  /**
   * 编辑规则
   */
  updateFindRule() {
    const {
      name,
      componentInstancePrefixName,
      comments,
    } = this.validateForm.value;
    let url = `businessTopo/updateFindRule.do?id=${
      this.currentRow["id"]
    }&componentId=${
      this.nodeInfo["id"]
    }&name=${name}&componentInstancePrefixName=${componentInstancePrefixName}&comments=${comments}&ruleCharacteristic=${JSON.stringify(
      this.ruleCharacteristicList
    )}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        toastr["success"]("编辑成功");
        this.resetForm();
        this.getFindRuleByComponentID();
      } else {
        toastr["error"](data.message);
      }
    });
  }

  /**
   * 移除规则
   */
  deleteRule(row: object) {
    let url = `businessTopo/deleteFindRule.do?id=${row["id"]}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        toastr["success"]("删除成功");
        this.getFindRuleByComponentID();
      } else {
        toastr["error"](data.message);
      }
    });
  }

  /**
   * 批量删除规则
   */
  batchDeleteRule() {}
}
