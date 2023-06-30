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
import { NzTreeNode } from "ng-zorro-antd";
import { HostService } from "../host-service";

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
  constructor(
    private CmdbService: CmdbService,
    private fb: FormBuilder,
    private HostService: HostService
  ) {
    this.validateForm = this.fb.group({
      name: ["", [Validators.required], [this.nameValidator]],
      componentInstancePrefixName: [
        "",
        [Validators.required],
        [this.nameValidator],
      ],
      comments: [""],
      isFromTemplate: [""],
      FromTemplate: [""],
    });
  }
  @Input() maintainGroupID: Number = 0;
  templateList: Array<any> = [];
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
    "进程参数",
    "端口",
    "安装路径",
    "可执行程序名称",
  ];
  comparatorList: Array<any> = ["包含"];
  @Input() nodeInfo: Object = {};
  @Input() dispatchBizList: any = [];
  dispatchBizNodes: any = [];
  searchValue: string = "";
  expandKeys: Array<any> = [];
  checkedKeys: Array<any> = [];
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
    const dispatchBizListChange: SimpleChange = changes["dispatchBizList"];
    if (nodeInfoChange) {
      this.resetForms();
    }
    if (
      nodeInfoChange &&
      this.nodeInfo["objType"] === "component" &&
      this.nodeInfo["id"]
    ) {
      this.keyword = "";
      this.pageIndex = 1;
      this.getFindRuleByComponentID();
      this.getTemplateList();
    }
    if (dispatchBizListChange) {
    }
  }
  changesFromTemplate(templateType: any) {
    if (templateType[1]) {
      this.getTzDetailInfo(templateType[1], (data: Object) => {
        this.ruleCharacteristicList = data["characteristicList"];
      });
    }
  } // 获取特征信息
  getTzDetailInfo(id: string, callback: Function) {
    let url = "processTemplate/detail.do";
    let params = {
      id: id,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        callback && callback(data.data);
      } else {
        toastr["error"](data.message || "获取特征信息失败");
      }
    });
  }
  mouseAction(name: string, e: any): void {}
  /**
   * 查询模版分类
   */
  getTemplateList() {
    let url = "processTemplateCatalog/getList.do";
    this.CmdbService.postDataByFullUrl(url, {}, "application/json").subscribe(
      (data) => {
        console.log("data", data);
        if (data["code"] == "000000") {
          let tempList = data.data.filter((item: any) => {
            return item.processTemplateList != null;
          });
          let list = tempList.map((res: any) => {
            let params = {
              label: res.name,
              value: res.id,
              children: res.processTemplateList.map((row: any) => {
                return {
                  label: row.name,
                  value: row.id,
                  isLeaf: true,
                };
              }),
            };
            return params;
          });
          this.templateList = list;
        } else {
          toastr["error"](data.message || "查询失败");
          // swal("删除失败", data.message, "error");
        }
      }
    );
  }
  // 获取当前组件的组件实例
  getFindRuleByComponentID() {
    this.tableLoading = true;
    this.displayData = [];
    let url = `businessTopo/getFindRuleByComponentID.do?componentId=${this.nodeInfo["id"]}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.dataListAll = data.data;
        this.HostService.setFindRules(data.data);
        this.dataListAll.forEach((ele) => {
          ele.componentName = this.nodeInfo["title"];
        });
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
          ele.name &&
          ele.name.toLowerCase().indexOf(this.keyword.toLowerCase()) !== -1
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
    this.validateForm.patchValue({
      name: "",
      componentInstancePrefixName: "",
      comments: "",
      isFromTemplate: "",
      maintainGroupId: "",
      FromTemplate: [],
    });
    this.ruleCharacteristicList = [
      {
        characteristicKey: "进程名称",
        characteristicValue: "",
        comparator: this.comparatorList[0],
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
    this.currentRow = JSON.parse(JSON.stringify(row));
    this.validateForm.patchValue({
      name: this.currentRow["name"],
      componentInstancePrefixName:
        this.currentRow["componentInstancePrefixName"],
      comments: this.currentRow["comments"],
      isFromTemplate: this.currentRow["isFromTemplate"],
      maintainGroupId: this.currentRow["maintainGroupId"],
      FromTemplate: [
        this.currentRow["templateCatalogId"],
        this.currentRow["templateId"],
      ],
    });
    this.ruleCharacteristicList = this.currentRow["ruleCharacteristic"];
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
    this.isNext = false;
    this.currentRow = JSON.parse(JSON.stringify(row));
    this.validateForm.patchValue({
      name: this.currentRow["name"],
      componentInstancePrefixName:
        this.currentRow["componentInstancePrefixName"],
      comments: this.currentRow["comments"],
      isFromTemplate: this.currentRow["isFromTemplate"],
      maintainGroupId: this.currentRow["maintainGroupId"],
      FromTemplate: [
        this.currentRow["templateCatalogId"],
        this.currentRow["templateId"],
      ],
    });
    this.ruleCharacteristicList = this.currentRow["ruleCharacteristic"];
    this.searchValue = "";
    this.expandKeys = [this.dispatchBizList.key];
    this.dispatchBizList.children.forEach((ele: any) => {
      this.expandKeys.push(ele.key);
    });
    this.checkedKeys = [];
    this.selectedList = [];
    this.selectedNode = {};
    this.dispatchBizNodes = [
      new NzTreeNode(JSON.parse(JSON.stringify(this.dispatchBizList))),
    ];
    this.showLayer();
  }
  /**
   * 选中节点
   * @param $event
   */
  selectedList: Array<any> = [];
  selectedNode: Object = {};
  checkboxChange(origin: any, $event: any) {
    this.selectedNode[origin.key] = origin;
    this.selectedList = [];
    Object.keys(this.selectedNode).forEach((ele) => {
      if (this.selectedNode[ele].checked)
        this.selectedList.push(this.selectedNode[ele]);
    });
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
            : "克隆发现规则",
          "text-align: left;font-size: 18px;font-weight: 600",
        ],
        content: $(`#drawer`),
        area: ["900px", this.pageHeight + "px"],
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
      if (!control.value || !control.value.trim()) {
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
  resetForm($event: any): void {
    $event.preventDefault();
    layer.close(this.layerIndex);
    this.validateForm.reset();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsPristine();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  }
  resetForms() {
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
        characteristicKey: this.characteristicKeyList[0],
        characteristicValue: "",
        comparator: this.comparatorList[0],
      },
    ];
  }
  // 删除表格行
  deleteRow(row: any, index: number) {
    if (this.ruleCharacteristicList.length === 1)
      return toastr["warning"]("最后一条特征信息，不可以删除！");
    this.ruleCharacteristicList = this.ruleCharacteristicList.filter(
      (ele, i) => {
        return index !== i;
      }
    );
  }

  // 新建/编辑表单
  submitForm = ($event: any) => {
    $event.preventDefault();
    const hasValue = this.ruleCharacteristicList.every((ele) => {
      return ele.characteristicValue;
    });
    if (!hasValue) return toastr["warning"]("请输入特征值");
    if (this.validateRuleCharacteristic())
      return toastr["warning"](
        `存在重复的${this.repeatRule["characteristicKey"]}，请修改特征信息后再次保存`
      );
    this.operationType === 2 ? this.updateFindRule() : this.addFindRule();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsDirty();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  };
  /**
   * 校验特征字段信息是否为空 是否重复
   */
  repeatRule: Object = {};
  validateRuleCharacteristic() {
    this.repeatRule = {};
    let hasSame = false;
    this.ruleCharacteristicList.forEach((ele, cIndex) => {
      const flag = this.ruleCharacteristicList.some((rule, index) => {
        return (
          rule.characteristicKey === ele.characteristicKey &&
          rule.characteristicValue === ele.characteristicValue &&
          rule.comparator === ele.comparator &&
          cIndex !== index
        );
      });
      if (flag) {
        hasSame = flag;
        this.repeatRule = JSON.parse(JSON.stringify(ele));
      }
    });
    return hasSame;
  }
  operationType: number = 1; // 1 新增； 2 编辑； 3 克隆
  /**
   * 新增
   */
  addFindRule() {
    const {
      name,
      componentInstancePrefixName,
      comments,
      isFromTemplate,
      FromTemplate,
    } = this.validateForm.value;

    let url = `businessTopo/addFindRule.do`;
    let params = {
      isFromTemplate,
      templateId: FromTemplate[1],
      templateCatalogId: FromTemplate[0],
      maintainGroupId: this.maintainGroupID,
      componentId: "",
      name: name,
      componentInstancePrefixName: componentInstancePrefixName,
      comments: comments || "",
      ruleCharacteristic: this.ruleCharacteristicList,
    };
    if (this.operationType === 1) {
      params.componentId = this.nodeInfo["id"];
    } else {
      params.componentId = this.selectedList[0].id;
    }
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        toastr["success"](`${this.operationType === 1 ? "新增" : "克隆"}成功`);
        this.resetForms();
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
      isFromTemplate,
      FromTemplate,
    } = this.validateForm.value;
    let url = `businessTopo/updateFindRule.do`;
    let params = {
      isFromTemplate,
      templateId: FromTemplate[1],
      templateCatalogId: FromTemplate[0],
      maintainGroupId: this.maintainGroupID,
      id: this.currentRow["id"],
      componentId: this.nodeInfo["id"],
      name: name,
      componentInstancePrefixName: componentInstancePrefixName,
      comments: comments || "",
      ruleCharacteristic: this.ruleCharacteristicList,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        toastr["success"]("编辑成功");
        this.resetForms();
        this.getFindRuleByComponentID();
      } else {
        toastr["error"](data.message);
      }
    });
  }

  /**
   * 克隆
   */
  isNext: boolean = false;
  nextStep() {
    if (this.selectedList.length !== 1) {
      return toastr["warning"]("请勾选需要克隆的组件，仅支持选择一个");
    }
    this.isNext = true;
  }
  cancelNext() {
    this.isNext = false;
    this.resetForms();
  }

  /**
   * 移除规则
   */
  deleteRule(ids: any, isBatch?: boolean) {
    let url = `businessTopo/deleteFindRule.do?ids=${ids}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        toastr["success"]("删除成功");
        if (isBatch) this.pageIndex = 1;
        if (this.displayData.length === 1 && !isBatch)
          this.pageIndex = this.pageIndex - 1;
        this.getFindRuleByComponentID();
      } else {
        toastr["error"](data.message);
      }
    });
  }

  /**
   * 批量删除规则
   */
  batchDeleteRule() {
    let idList: Array<any> = [];
    this.dataListAll.forEach((ele) => {
      if (ele.checked) idList.push(ele.id);
    });
    this.deleteRule(idList.join(","), true);
  }
}
