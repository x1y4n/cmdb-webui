import {
  Component,
  OnInit,
  EventEmitter,
  Output,
  Input,
  OnChanges,
  SimpleChanges,
  SimpleChange,
} from "@angular/core";
import { Observable } from "rxjs/Observable";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { FormBuilder, FormGroup, FormControl } from "@angular/forms";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { NzTreeNode } from "ng-zorro-antd";
registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

@Component({
  selector: "host-list",
  templateUrl: "./../view/host-list.component.html",
  styleUrls: ["./base-style.css", "./host-list.css"],
})
export class HostListComponent implements OnChanges, OnInit {
  @Input() module_id: number = 83;
  @Input() tabName: string = "主机";
  @Input() maintainGroupID: Number = 0;
  @Input() maintaingrouplist: Array<any> = [];
  @Input() nodeInfo: Object = {};
  @Input() dispatchBizList: any = [];
  @Input() canOperateTopo: boolean = false;
  allNodes: any = [];
  searchValue: string = "";
  pageSizeOptions: Array<number> = [10, 15, 20, 30, 40, 50];
  activehost: Boolean = true;
  hostServerKeyword: String = "";
  pageIndex: number = 1;
  pageSize: number = 15;
  total: Number = 0;
  serverpageSize: number = 15;
  servertotal: Number = 0;
  hostServerDataListAll: Array<any> = [];
  hostServerDataList: Array<any> = [];
  loading: Boolean = false;
  orderBy: String = "";
  order: String = "";
  searchGenderList: Array<any> = [];

  allChecked1 = false;
  indeterminate1 = false;
  // allChecked2 = false;
  // indeterminate2 = false;
  advancedSearch: Object = {};
  isBatchEdit: Boolean = false;

  // 服务器详情
  modalList: Array<any> = [];
  modalInstanceObj: Object = {};
  wait: any;
  title: string = "";
  newModInsFlag: Number = 1;

  modifiedloading: Boolean = false;
  // 基础属性
  hasAutoFindHostField: Boolean = false;
  isEditAttrInfo: Boolean = false;

  validateFormServer: FormGroup;
  controlArrayServer: any = [
    { name: "时间范围", key: "dateTime" },
    { name: "用户", key: "username", lists: [] },
    {
      name: "类型",
      key: "typeValue",
      lists: [
        { label: "新增", value: "新增" },
        { label: "修改", value: "修改" },
        { label: "删除", value: "删除" },
      ],
    },
  ];
  // 变更
  username: String = "";
  typeValue: String = "";
  startTime: string = "";
  endTime: string = "";
  modifiedListAll: Array<any> = [];
  modifiedList: Array<any> = [];
  modifiedtotal: number = 0;
  modifiedpageSize: number = 10;
  modifiedpageIndex: number = 1;
  ModuleInstanceID: Number = 0;
  selectedIDs: Array<any> = [];
  hostIDs: Array<any> = []; // 非自动发现主机

  removeHostOrServer: Boolean = false;
  hostserverTitle: String = "";
  removerUserId: number = 0;
  layerIndex: number = -1;
  assetAuthInfoList: Array<any> = [];
  assetAuthLayerIndex: number = -1;
  // exportLoading: Boolean = false
  exportLoading: number = 0;
  checkRela: any = []; // 导出时多选关系
  // 导出时关系多选
  allRelaChecked = false;
  RelaIndeterminate = false;
  // CI搜索框
  relationshipModuleList: any = [];
  relashipModuleList: any = {};
  relationshipModule: string = "999999";
  ralationshipID: string = "";
  relationID: EventEmitter<any> = new EventEmitter<any>();

  // 主机筛选字段
  filtersOfStatus: Array<any> = [];
  filtersOfBizStatus: Array<any> = [];
  filtersOfVirtualMachine: Array<any> = [
    { text: "是", value: "是" },
    { text: "否", value: "否" },
  ];
  filtersOfXinchuangOS: Array<any> = [
    { text: "是", value: "是" },
    { text: "否", value: "否" },
  ];
  filtersOfDeployEnv: Array<any> = [];
  filterObject: Object = {
    status: "'运行中'",
    isVirtual: "",
    depEnvironment: "",
    bizStatus: "",
    xinchuangOS: "",
  };
  statusSelect: Array<any> = [[], [], [], [], []];
  filterDropdownVisible: Array<any> = [false, false, false];
  hostFieldWithNotAutofind: Array<any> = []; // 主机非自动发现属性
  //所有下拉菜单数据数组 最终数据
  allOptionData: any = {};
  //CI编辑模型
  editModuleIns: Object = {};
  //CI下拉菜单最终数据
  selOptions: any = {};
  //CI引用数据
  insRefData: any = {};
  //CI引用的最终数据
  selRef: any = {};
  testDate: Array<any> = [];
  //模型数据
  data: Array<any> = [
    {
      attributesGroupID: 0,
      attributesGroupName: "",
      attributesID: 0,
      attributesName: "",
      attributesType: "",
      createTime: 0,
      createUser: "",
      instanceColumnName: "",
      isCode: false,
      isRequired: false,
      islabel: false,
      issable: true,
      length: "",
      level: "",
      moduleID: "",
    },
  ];
  attrData: Array<any>;
  hostAttrData: Array<any> = [];
  pageTotal: number = 0;
  constructor(private fb: FormBuilder, private CmdbService: CmdbService) {}
  //页面的高度自适应
  pageHeight: number;
  pageWeight: Number;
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
    // 获取主机表头筛选字段(状态、是否为虚拟机)
    // this.getAttributesOption(2553)
    this.getAttributesOption(2630);
    this.getAttributesOption(3295);
    this.validateFormServer = this.fb.group({});
    for (let i of this.controlArrayServer) {
      this.validateFormServer.addControl(i.key, new FormControl());
    }
    this.onSearchOption("");
    // 获取当前维护组下相关属性信息
    this.getWarehouseInstanceAttributes();
  }

  timeout: any = null;
  ngOnChanges(changes: SimpleChanges) {
    let that = this;
    that.activehost = +that.module_id === 83;
    // 防抖防止多次调用
    clearTimeout(that.timeout);
    that.timeout = setTimeout(() => {
      let maintainGroupIDChange: SimpleChange = changes["maintainGroupID"];
      let nodeInfoChange: SimpleChange = changes["nodeInfo"];
      if (nodeInfoChange) {
        that.hostServerKeyword = "";
        that.allChecked1 = false;
        that.indeterminate1 = false;
        that.pageIndex = 1;
        that.selectedIDs.splice(0);

        that.resetFilters();
        that.getInstanceListByGroupID();
      }
      if (maintainGroupIDChange) {
        that.getWarehouseInstanceAttributes();
      }
    }, 700);
  }
  clearKeyword() {
    this.hostServerKeyword = "";
  }
  hostServerSearch() {
    this.pageIndex = 0;
    this.getInstanceListByGroupID();
  }
  sortkey: any = {};
  hostSort(key: any, value: any): void {
    this.sortkey = {};
    this.sortkey[key] = value;
    this.orderBy = value ? key : "";
    this.order = value === "descend" ? "desc" : value === "ascend" ? "asc" : "";
    this.getInstanceListByGroupID();
  }
  searchData(reset: boolean = false): void {
    if (reset) {
      this.pageIndex = 1;
    }
    this.hostServerDataList = this.hostServerDataListAll.slice(
      this.pageSize * (this.pageIndex - 1),
      this.pageSize * this.pageIndex
    );

    this.refreshStatus();
  }

  updateFilter(value: string[]): void {
    this.searchGenderList = value;
    this.searchData(true);
  }
  changeDrownStatus(val: number) {
    this.filterDropdownVisible[val] = !this.filterDropdownVisible[val];
    if (!this.filterDropdownVisible[val]) {
      this.getInstanceListByGroupID();
    }
  }

  filterChange(select: Array<any>, searchAddress: any, val: number) {
    this.filterDropdownVisible[val] = false;
    let arr: Array<any> = [];
    select.forEach((ele) => {
      arr.push("'" + ele + "'");
    });
    this.filterObject[searchAddress] = arr.join(",");
    this.getInstanceListByGroupID();
  }
  // 自定义筛选功能
  filterStatusChange(select: any, val: number) {
    this.statusSelect[val] = select;
  }
  resetStatus(column: string, val: number, groupChange?: Boolean) {
    this.statusSelect[val] = [];
    let filters: Array<any>;
    if (val === 0) {
      filters = [...this.filtersOfStatus];
      filters.forEach((ele) => {
        ele.byDefault = false;
      });
      this.filtersOfStatus = JSON.parse(JSON.stringify(filters));
    } else if (val === 1) {
      filters = [...this.filtersOfVirtualMachine];
      filters.forEach((ele) => {
        ele.byDefault = false;
      });
      this.filtersOfVirtualMachine = JSON.parse(JSON.stringify(filters));
    } else if (val === 2) {
      filters = [...this.filtersOfDeployEnv];
      filters.forEach((ele) => {
        ele.byDefault = false;
      });
      this.filtersOfDeployEnv = JSON.parse(JSON.stringify(filters));
    } else if (val === 3) {
      filters = [...this.filtersOfBizStatus];
      filters.forEach((ele) => {
        ele.byDefault = false;
      });
      this.filtersOfBizStatus = JSON.parse(JSON.stringify(filters));
    } else if (val === 4) {
      filters = [...this.filtersOfXinchuangOS];
      filters.forEach((ele) => {
        ele.byDefault = false;
      });
      this.filtersOfXinchuangOS = JSON.parse(JSON.stringify(filters));
    }
    if (!groupChange) this.filterChange(this.statusSelect[val], column, val);
  }
  checkAll(value: boolean): void {
    this.hostServerDataList.forEach((data) => (data.checked = value));

    this.refreshStatus();
  }
  // 所选 所属应用系统是否一致
  isSystemSome: boolean = true;
  refreshStatus(): void {
    let allChecked1 = false;
    let allUnChecked1 = false;
    let hasChecked1 = false;
    allChecked1 =
      this.hostServerDataListAll.length > 0 &&
      this.hostServerDataList.every((value) => value.checked === true);
    allUnChecked1 = this.hostServerDataList.every((value) => !value.checked);
    hasChecked1 = this.hostServerDataListAll.some(
      (value) => value.checked === true
    );
    this.allChecked1 = allChecked1;
    this.indeterminate1 =
      (!allChecked1 && !allUnChecked1) || (!allChecked1 && hasChecked1);
    this.modalList = this.hostServerDataListAll.filter((ele) => {
      return ele.checked;
    });
    this.selectedIDs.splice(0);
    this.modalInstanceObj = {};
    this.modalList.forEach((modal) => {
      this.selectedIDs.push(modal["ModuleInstanceID"]);
      modal["editModuleIns"] = {};
      for (let par of this.attrData) {
        if (
          par.attributesType == "REFERENCE" &&
          this.disabledModifyAttr.indexOf(par["attributesName"]) === -1
        ) {
          let moduleIns = null;
          if (par["attributesName"] === "所属应用系统") {
            moduleIns = this.insRefData[par.instanceColumnName].find(
              (itemd: any) => {
                return (
                  modal["所属应用系统ID"] === +itemd.appSystemId &&
                  modal["MaintainGroupID"] === +itemd.maintainGroupId
                );
              }
            );
            modal.editModuleIns[par.attributesName] = moduleIns || {
              appSystemId: String(modal["所属应用系统ID"]),
              maintainGroupId: String(modal["MaintainGroupID"]),
            };
          } else {
            moduleIns = this.insRefData[par.instanceColumnName].find(
              (itemd: any) => {
                return modal[par.attributesName] === itemd.Name;
              }
            );
            modal.editModuleIns[par.attributesName] = moduleIns
              ? moduleIns.ID
              : "";
          }
        } else {
          modal.editModuleIns[par.attributesName] = modal[par.attributesName];
        }
      }
      this.modalInstanceObj[modal.ModuleInstanceID] = JSON.parse(
        JSON.stringify(modal)
      );
    });
    if (this.modalList.length) {
      this.isSystemSome = this.modalList.every(
        (res) => res["所属拓扑"] === this.modalList[0]["所属拓扑"]
      );
    }
  }

  // 重置筛选数据
  resetFilters() {
    this.resetStatus("isVirtual", 1, true);
    this.resetStatus("depEnvironment", 2, true);
    this.resetStatus("bizStatus", 3, true);
    this.resetStatus("xinchuangOS", 4, true);
    // this.statusSelect[0] = ["运行中"];
    this.filterObject = {
      status: "",
      isVirtual: "",
      depEnvironment: "",
      bizStatus: "",
      xinchuangOS: "",
    };
    let filters: Array<any>;
    filters = [...this.filtersOfStatus];
    filters.forEach((ele) => {
      ele.byDefault = ele.value === "运行中";
    });
    this.filtersOfStatus = JSON.parse(JSON.stringify(filters));
  }
  initData() {
    this.hostServerKeyword = "";
    this.allChecked1 = false;
    this.indeterminate1 = false;
    this.pageIndex = 1;
    this.selectedIDs.splice(0);
    this.resetFilters();

    this.getInstanceListByGroupID();
  }
  /**
   * 根据模型id与维护组id获取实例
   */
  getInstanceListByGroupID() {
    let moduleID = this.module_id;
    // let regex = "((25[0-5]|2[0-4]\\d|((1\\d{2})|([1-9]?\\d)))\\.){3}(25[0-5]|2[0-4]\\d|((1\\d{2})|([1-9]?\\d)))"
    let url = "";
    this.modalInstanceObj = {};
    this.isBatchEdit = false;
    this.modifiedList;
    this.isAll = false;
    if (moduleID === 83) {
      url = "maintainGroup/getInstanceListByGroupID2.do";
    } else {
      url = "maintainGroup/getModuleInstanceList.do";
    }

    url +=
      `?moduleID=${moduleID}` +
      `&maintainGroupID=${this.maintainGroupID}&pageSize=10000&pageNum=1&order=${this.order}&orderBy=${this.orderBy}` +
      `&keyword=${this.hostServerKeyword}&advancedSearch=${JSON.stringify(
        this.advancedSearch
      )}` +
      `&status=${this.filterObject["status"]}&isVirtual=${this.filterObject["isVirtual"]}&depEnvironment=${this.filterObject["depEnvironment"]}&bizStatus=${this.filterObject["bizStatus"]}&xinchuangOS=${this.filterObject["xinchuangOS"]}`;
    this.loading = true;

    if (this.nodeInfo["objType"] === "cluster")
      url = url + `&clusterId=${this.nodeInfo["id"]}`;
    if (this.nodeInfo["objType"] === "component")
      url = url + `&componentId=${this.nodeInfo["id"]}`;
    if (this.nodeInfo["objType"] === "node")
      url = url + `&vertexId=${this.nodeInfo["id"]}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.pageTotal = data.data.resultCount;
        this.hostServerDataListAll = data.data.resultSet;
        this.hostServerDataListAll.forEach((item) => {
          item.checked = false;
        });
        this.total = data.data.resultCount;
        if (data.data.hostStatus) {
          let statusArr = this.filterObject["status"].split(",");
          let listArr: Array<any> = [];
          data.data.hostStatus.forEach((ele: string) => {
            listArr.push({
              text: ele[Object.keys(ele)[0]],
              value: ele[Object.keys(ele)[0]],
              byDefault:
                statusArr.indexOf(`'${ele[Object.keys(ele)[0]]}'`) !== -1,
            });
          });
          this.filtersOfStatus = listArr;
        }
        this.searchData(true);
      } else {
        toastr["warning"](data["message"]);
      }
      this.loading = false;
      // moduleID === 83 ? (this.loading = false) : (this.serverloading = false);
    });
  }
  /**
   * 双击查看主机详情信息
   */
  async showDetail(val: Object) {
    this.newModInsFlag = 1;
    this.isBatchEdit = false;
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.hostServerDataListAll.forEach((item) => {
      item.checked = false;
    });
    this.refreshStatus();
    this.removeHostOrServer = false;
    this.modalList.splice(0);
    this.modalList.push(val);
    this.ModuleInstanceID = val["ModuleInstanceID"];
    this.hostIDs = [val["ModuleInstanceID"]];
    // await this.getHostFieldWithNotAutofind()
    // 获取基础属性
    // this.getWarehouseInstanceAttributes()
    this.modalList.forEach((modal) => {
      modal["editModuleIns"] = {};
      for (let par of this.attrData) {
        if (
          par.attributesType == "REFERENCE" &&
          this.disabledModifyAttr.indexOf(par["attributesName"]) === -1
        ) {
          let moduleIns = null;
          if (par["attributesName"] === "所属应用系统") {
            moduleIns = this.insRefData[par.instanceColumnName].find(
              (itemd: any) => {
                return (
                  modal["所属应用系统ID"] === +itemd.appSystemId &&
                  modal["MaintainGroupID"] === +itemd.maintainGroupId
                );
              }
            );
            modal.editModuleIns[par.attributesName] = moduleIns || {
              appSystemId: String(modal["所属应用系统ID"]),
              maintainGroupId: String(modal["MaintainGroupID"]),
            };
          } else {
            moduleIns = this.insRefData[par.instanceColumnName].find(
              (itemd: any) => {
                return modal[par.attributesName] === itemd.Name;
              }
            );
            modal.editModuleIns[par.attributesName] = moduleIns
              ? moduleIns.ID
              : "";
          }
        } else {
          modal.editModuleIns[par.attributesName] = modal[par.attributesName];
        }
      }
      this.modalInstanceObj[modal.ModuleInstanceID] = JSON.parse(
        JSON.stringify(modal)
      );
    });
    this.modalList[0]["attrData"] = this.attrData.filter((ele: any) => {
      return (
        ele.attributesName !== "服务器类型" &&
        ele.attributesName !== "IP" &&
        ele.attributesID !== 0
      );
    });
    setTimeout(() => {
      this.insRefData = JSON.parse(JSON.stringify(this.insRefData));
    }, 200);
    // this.getModelAttr()
    // 获取关系信息
    await this.getRelationshipedInstance(this.modalList[0], 0);
    this.validateFormServer.patchValue({
      dateTime: [
        new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
        new Date(),
      ],
    });
    this.onTimeChange([
      new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
      new Date(),
    ]);
    this.getRecord();
    this.isEditAttrInfo = false;
    this.showLayer(this.modalList);
  }
  /**
   * 获取主机、服务器基础属性 表头
   */
  getWarehouseInstanceAttributes() {
    let url = `warehouse/getWarehouseInstanceAttributes.do?moduleID=${this.module_id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.attrData = data.data;
        this.hostAttrData = [];
        data.data.forEach(
          (res: {
            attributesID: any;
            ralationshipID: any;
            instanceColumnName: any;
            attributesType: any;
            attributesName: any;
          }) => {
            let hideColumn: any = ["名称", "IP", "所属拓扑"];
            if (!hideColumn.includes(res.attributesName)) {
              this.hostAttrData.push({
                attributesName: res.attributesName,
                attributesType: res.attributesType,
                instanceColumnName: res.instanceColumnName,
                ralationshipID: res.ralationshipID,
                attributesID: res.attributesID,
              });
            }
          }
        );
        this.getOptionData();
      }
    });
  }
  /**
   * 分配当前属性值
   * @param model
   * @param modelIndex
   */
  getModelAttr() {
    // this.modalList.forEach((modal) => {
    //   modal['editModuleIns'] = {}
    //   for (let par of this.attrData) {
    //     if (par.attributesType == 'REFERENCE' && this.disabledModifyAttr.indexOf(par['attributesName']) === -1) {
    //       const moduleIns = this.insRefData[par.instanceColumnName].find((itemd: any) => {
    //         return modal[par.attributesName] === itemd.Name
    //       })
    //       modal.editModuleIns[par.attributesName] = moduleIns ? moduleIns.ID : ''
    //     } else {
    //       modal.editModuleIns[par.attributesName] = modal[par.attributesName]
    //     }
    //   }
    //   this.modalInstanceObj[modal.ModuleInstanceID] = JSON.parse(JSON.stringify(modal))
    // })
    // if (this.activehost) this.modalList[0]['attrData'] = this.attrData.filter((ele: any) => {
    //   return ele.attributesName !== '服务器类型' && ele.attributesName !== 'IP'
    // })
    // setTimeout(() => {
    //   this.insRefData = JSON.parse(JSON.stringify(this.insRefData))
    // }, 200);
  }
  /**
   * 获取主机关系信息
   */
  currentRalationshipModuleIDList: Array<any> = [];
  getRelationshipedInstance(model: Object, modelIndex: number) {
    return new Promise((resolve) => {
      let url =
        `instance/resourceGetRelationshipedInstance.do?moduleID=${this.module_id}` +
        `&instanceID=${model["ModuleInstanceID"]}&isVirtual=${model["是否为虚拟机"]}`;
      this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
        if (data.code == "000000") {
          this.modalList[modelIndex]["allRelaGroup"] = data.data.filter(
            (ele: any) => {
              return ele.instance.length !== 0;
            }
          );
          this.currentRalationshipModuleIDList = [];
          const titleArr: Array<any> = [];
          data.data.forEach((ele: any) => {
            if (ele.ralationshipModule === "IP") {
              ele.instance.forEach((ins: any) => {
                titleArr.push(ins["名称"]);
              });
            }
          });
          this.title = titleArr.join(",");
        }
        resolve(true);
      });
    });
  }
  disabledModifyAttr: Array<any> = [
    "运维负责人",
    "IP",
    // "所属应用系统",
    "主机序列号",
    "状态",
    "部署环境",
  ];
  /**
   * 获取所有下拉菜单数据数组 最终数据
   */
  getOptionData() {
    this.editModuleIns = {};
    for (let par of this.attrData) {
      if (par.attributesType == "OPTION") {
        let url =
          "moduleAttributes/getAttributesOption.do?attributesID=" +
          par.attributesID;
        this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
          if (data["code"] == "000000") {
            let str = data["data"][0]["Value"];
            let arr1 = str.split(",");
            this.allOptionData[par.attributesName] = arr1;
            // if (!this.isBatchEdit) this.editModuleIns[par.attributesName] = model[par.attributesName]
          }
        });
      } else if (par.attributesType == "REFERENCE") {
        //实例取引用attrid发请求获取属性下引用模型中的实例
        this.getInsRef(par);
      }
      if (
        (par.attributesType !== "OPTION" &&
          par["attributesType"] !== "REFERENCE") ||
        this.disabledModifyAttr.indexOf(par["attributesName"]) !== -1
      ) {
        // if (!this.isBatchEdit) this.editModuleIns[par.attributesName] = model[par.attributesName]
      }
    }
  }
  selectOptionList: any = {};
  getInsRef(attr: any, idStr?: string) {
    let url =
      "moduleAttributes/getAttributesReference.do?attributesID=" +
      attr.attributesID;
    if (attr.attributesName === "所属应用系统" && idStr) {
      url = `/instance/getAppSystemAndMaintainGroupByUser.do?id=${idStr}&moduleID=${this.module_id}`;
    }

    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        let result = data.data;
        if (result[0].hasOwnProperty("工号")) {
          // 支持人员增加工号和部门
          result = data.data.map((itemd: any) => {
            return {
              ID: itemd.ID,
              Name: itemd.Name + "|" + itemd["工号"] + "|" + itemd["部门"],
            };
          });
        }
        this.insRefData[attr.instanceColumnName] = result;
        this.selectOptionList[attr.attributesID] = result.slice(0, 20);
        this.insRefData[attr.attributesName] = result;
      } else {
        toastr["warning"](data["message"]);
        this.insRefData[attr.instanceColumnName] = [];
        this.insRefData[attr.attributesName] = [];
      }
    });
  }
  // getOptionData(model: Object) {
  //   this.editModuleIns = {}
  //   for (let par of this.modalList[0].attrData) {
  //     if (par.attributesType == 'OPTION') {
  //       let url = 'moduleAttributes/getAttributesOption.do?attributesID=' + par.attributesID
  //       this.CmdbService.getDataByFullUrl(url).subscribe(data => {
  //         if (data["code"] == "000000") {
  //           let str = data['data'][0]['Value'];
  //           let arr1 = str.split(',');
  //           this.allOptionData[par.attributesName] = arr1
  //           if (!this.isBatchEdit) this.editModuleIns[par.attributesName] = model[par.attributesName]
  //         }
  //       })
  //     } else if (par.attributesType == 'REFERENCE') {
  //       //实例取引用attrid发请求获取属性下引用模型中的实例
  //       this.getInsRef(par, model)
  //     }
  //     if (par.attributesType !== 'OPTION' && par['attributesType'] !== 'REFERENCE' || this.disabledModifyAttr.indexOf(par['attributesName']) !== -1) {
  //       if (!this.isBatchEdit) this.editModuleIns[par.attributesName] = model[par.attributesName]
  //     }
  //   }
  // }

  /**
   * 获取主机的非自动发现字段
   */
  getHostFieldWithNotAutofind() {
    return new Promise((resolve) => {
      let url = `instance/getHostFieldWithNotAutofind.do?hostIDs=${this.hostIDs.join(
        ","
      )}`;
      this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
        if (data.code == "000000") {
          this.hasAutoFindHostField = false;
          this.hostFieldWithNotAutofind = data.data;
          if (this.isBatchEdit)
            this.hostFieldWithNotAutofind.splice(
              this.hostFieldWithNotAutofind.findIndex(
                (item) => item === "节点编号"
              ),
              1
            );
          this.hasAutoFindHostField = data.data.length !== 0;
        }
        resolve(true);
      });
    });
  }
  /**
   * attributesID=204 主机品牌列表
   *
   */
  getAttributesOption(val: Number): void {
    if (this.module_id !== 83) return;
    let url = `moduleAttributes/getAttributesOption.do?attributesID=${val}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        let listArr: Array<any> = [];
        data.data[0].Value.split(",").forEach((ele: string) => {
          listArr.push({
            text: ele,
            value: ele,
            byDefault: ele === "运行中",
          });
        });
        if (val === 2553) this.filtersOfStatus = listArr;
        if (val === 2630) this.filtersOfDeployEnv = listArr;
        if (val === 3295) this.filtersOfBizStatus = listArr;
      }
    });
  }

  // 弹窗
  showLayer(row: any) {
    const that = this;
    setTimeout(() => {
      const titleName = this.title;
      this.layerIndex = layer.open({
        type: 1,
        title: [
          titleName,
          "text-align: center;font-size: 18px;font-weight: 600",
        ],
        content: $(`#${row["名称"]}`),
        area: ["1150px", "650px"],
        shade: 0,
        maxmin: false,
        moveOut: true,
        offset: "auto",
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

  editAttrInfo(): void {
    this.isEditAttrInfo = true;
  }
  // 取消批量编辑
  cancelBatchModify() {
    this.isBatchEdit = false;
  }
  saveAttrInfo(): void {
    let url = `instance/batchModifyHost.do`;
    let modifyInstances: Array<any> = [];
    if (this.isBatchEdit) {
      Object.keys(this.modalInstanceObj).forEach((insId: any) => {
        const moduleIns = { ...this.modalInstanceObj[insId].editModuleIns };
        if (moduleIns) {
          Object.keys(moduleIns).forEach((ele) => {
            if (this.disabledModifyAttr.indexOf(ele) !== -1)
              delete moduleIns[ele];
          });
        }
        moduleIns["moduleInstanceID"] = insId;
        modifyInstances.push({ ...moduleIns });
      });
    } else if (this.openEditSys) {
      // 批量调整所属拓扑
      Object.keys(this.modalInstanceObj).forEach((insId: any) => {
        const moduleIns = {
          所属应用系统: this.appSystemId,
          moduleInstanceID: insId,
        };
        modifyInstances.push({ ...moduleIns });
      });
    } else {
      modifyInstances[0] = {};
      Object.keys(this.modalList[0].editModuleIns).forEach((ele) => {
        if (this.disabledModifyAttr.indexOf(ele) === -1)
          modifyInstances[0][ele] = this.modalList[0].editModuleIns[ele];
      });
      modifyInstances[0]["moduleInstanceID"] =
        this.modalList[0]["ModuleInstanceID"];
    }
    let params = {
      moduleID: this.module_id,
      modifyInstances: modifyInstances,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        toastr["success"]("编辑成功", "提示：");
        this.isEditAttrInfo = false;
        this.getInstanceListByGroupID();
        layer.close(this.layerIndex);
        this.isBatchEdit = false;
        this.nzOnCancel();
      } else {
        toastr["warning"](data["message"]);
      }
    });
  }
  cancelEditAttrInfo(): void {
    this.isEditAttrInfo = false;
  }

  onTimeChange(result: Array<any>): void {
    if (!result || result.length === 0) {
      this.startTime = "";
      this.endTime = "";
    } else {
      this.startTime = this.formatDateTime(result[0]);
      this.endTime = this.formatDateTime(result[1]);
    }
  }

  onTimeOk(result: Date): void {}
  formatDateTime(date: any) {
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? "0" + m : m;
    var d = date.getDate();
    d = d < 10 ? "0" + d : d;
    var h = date.getHours();
    h = h < 10 ? "0" + h : h;
    var minute = date.getMinutes();
    minute = minute < 10 ? "0" + minute : minute;
    var second = date.getSeconds();
    second = second < 10 ? "0" + second : second;
    return y + "-" + m + "-" + d + " " + h + ":" + minute + ":" + second;
  }

  /**
   * 操作
   */
  async editDetail() {
    if (this.selectedIDs.length === 0) {
      return toastr["warning"](`请选择编辑的主机`);
    }
    this.isBatchEdit = true;
    // this.getModelAttr()
    setTimeout(() => {
      this.insRefData = JSON.parse(JSON.stringify(this.insRefData));
    }, 200);
    this.isEditAttrInfo = false;
    // this.modalInstanceObj = this.modalList
    // this.showLayer(this.modalList)
    this.removeHostOrServer = false;
    this.title = "批量编辑";
  }
  // 弹窗
  showLayerRemove(row: any) {
    const that = this;
    setTimeout(() => {
      layer.open({
        type: 1,
        title: [
          that.title,
          "text-align: left;font-size: 18px;font-weight: 600",
        ],
        content: $(`#${row["名称"]}`),
        area: ["1150px", "650px"],
        shade: 0,
        maxmin: false,
        moveOut: true,
        offset: "auto",
        zIndex: layer.zIndex,
        btn: ["确认", "取消"],
        success: function (layero: any) {
          layer.setTop(layero);
          layer.close(that.wait);
        },
        end: function () {
          //右上角关闭回调
          layer.close(that.wait);
        },
        yes: function (index: number, layero: any) {
          that.toRemove(index);
        },
        btn2: function (index: number, layero: any) {
          layer.close(index);
          //return false 开启该代码可禁止点击该按钮关闭
        },
      });
    }, 500);
  }
  // 获取移交维护组管理员
  isSelectOptionLoading: boolean = false;
  allPersonList: any = [];
  //引用选项太多时取前100
  onSearchOption(value: string, aid: number = 2572) {
    let modal_list: any = [183, 185];
    if (modal_list.includes(this.module_id)) return;
    this.isSelectOptionLoading = true;
    let url =
      "moduleAttributes/getAttributesReference2.do?attributesID=" +
      aid +
      "&keyword=" +
      value;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        this.allPersonList = data.data;
        this.isSelectOptionLoading = false;
      }
    });
  }
  /**
   * 移交主机
   */
  title1: string = "";
  transferHost(): void {
    if (this.selectedIDs.length === 0) {
      return toastr["warning"](`请选择移交的主机`);
    }
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.removeHostOrServer = true;
    this.title = "移交";
    this.hostserverTitle =
      "要移交的主机列表(跨系统移交的主机,若对方同意并同步到蓝鲸,则主机在蓝鲸中的业务归属也会同步,请知悉)";
    this.showLayerRemove(this.modalList);
  }
  /**
   * 下架服务器
   */
  removeServer(): void {
    if (this.selectedIDs.length === 0) {
      return toastr["warning"](`请选择下架的服务器`);
    }
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.removeHostOrServer = true;
    this.title = "下架";
    this.hostserverTitle = "要下架的服务器列表";
    this.showLayerRemove(this.modalList);
  }
  toRemove(closeIndex: number) {
    if (this.title == "移交") {
      this.toTransferHost(closeIndex);
    } else {
      this.toOffServerFromCabinet(closeIndex);
    }
  }
  // 移交主机
  toTransferHost(closeIndex: number) {
    let url = `maintainGroup/transferHost.do`;
    let receiverObj =
      this.allPersonList.find((item: any) => {
        return item.ID === this.removerUserId;
      }) || {};
    let receiver = {
      id: receiverObj.ID,
      gonghao: receiverObj.Name.split("|")[1],
      name: receiverObj.Name.split("|")[0],
      dept: receiverObj.Name.split("|")[2],
    };

    let hosts: Array<any> = [];
    hosts = this.modalList;
    hosts = hosts.map((item: any) => {
      return {
        instanceID: item.InstanceID,
        hostId: item.ModuleInstanceID,
        hostName: item["名称"],
        IP: item.IP,
        yunweifuzeren: item["运维负责人"],
        type: this.tabName,
        moduleID: this.module_id,
      };
    });
    let params = { receiver, hosts };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        toastr["success"]("移交已发起，等待接收人在OA-事务中心处理", "提示：");
        layer.close(closeIndex);
        this.getInstanceListByGroupID();
      } else {
        toastr["warning"](data["message"]);
      }
    });
  }
  // 下架服务器
  toOffServerFromCabinet(closeIndex: number) {
    let url = `maintainGroup/offServerFromCabinet.do`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(closeIndex);
      }
    });
  }

  getModuleRalationshipList(isIP: any = true) {
    let moduleid = +this.module_id;
    return new Promise((resolve) => {
      this.checkRela = [];
      this.allRelaChecked = false;
      this.RelaIndeterminate = false;
      let url =
        "ralationship/getModuleRalationshipList.do?selectedModuleID=" +
        moduleid;
      this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
        if (data["code"] == "000000") {
          this.relationshipModuleList = data.data;
          this.relashipModuleList[moduleid] = data.data;
          for (let temp of data.data) {
            this.checkRela.push({
              ralationshipModule: temp.ralationshipModule,
              ralationshipID: temp.ralationshipID,
              checked: false,
            });
            if (isIP && temp.ralationshipModule == "IP") {
              this.relationshipModule = temp.ralationshipID;
              this.relationID.emit(temp.ralationshipID);
              this.ralationshipID = temp.ralationshipID;
            }
          }
        }
        resolve(true);
      });
    });
  }
  /**
   * 导出服务器或主机
   */
  showExport(ind: number) {
    var that = this;
    if (ind == 1) {
      that.exportLoading = 1;
      that.exportHost("all", ind);
      return;
    }
    that.checkRela.forEach((item: any) => (item.checked = false));
    that.allRelaChecked = false;
    that.RelaIndeterminate = false;

    this.getModuleRalationshipList(true);
    layer.open({
      type: 1,
      title: "确认导出实例",
      area: ["420px", "320px"],
      shade: 0,
      offset: "auto",
      content: $(`#checkcheck`),
      btn: ["导出全部", "导出当前页", "导出所选"],
      btnAlign: "c",
      yes: function () {
        layer.closeAll();
        that.exportLoading = 1;
        that.exportHost("all", ind);
      },
      btn2: function () {
        layer.closeAll();
        that.exportLoading = 1;
        that.exportHost("sec", ind);
      },
      btn3: function () {
        layer.closeAll();
        that.exportHost("select", ind);
      },
      end: function () {
        $("#checkcheck").css({ display: "none" });
      },
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
  }
  updateAllRelaChecked(): void {
    this.RelaIndeterminate = false;
    if (this.allRelaChecked) {
      this.checkRela.forEach((item: any) => (item.checked = true));
    } else {
      this.checkRela.forEach((item: any) => (item.checked = false));
    }
  }
  updateSingleRelaChecked(list: string[]): void {
    for (let ch of this.checkRela) {
      if (list.indexOf(ch.ralationshipID) > -1) {
        ch.checked = true;
      } else {
        ch.checked = false;
      }
    }
    if (this.checkRela.every((item: any) => item.checked === false)) {
      this.allRelaChecked = false;
      this.RelaIndeterminate = false;
    } else if (this.checkRela.every((item: any) => item.checked === true)) {
      this.allRelaChecked = true;
      this.RelaIndeterminate = false;
    } else {
      this.RelaIndeterminate = true;
    }
  }

  exportHost(allOrCurrent: string, ind: number): void {
    let relationshipIDs: Array<any> = [];
    this.checkRela.forEach((rel: Object) => {
      if (rel["checked"]) relationshipIDs.push(rel["ralationshipID"]);
    });
    const needRelationship = relationshipIDs.length > 0 ? true : "";
    let moduleInstanceIDs: Array<any> = [];
    if (allOrCurrent === "all") {
      moduleInstanceIDs = [];
    }
    if (allOrCurrent === "sec") {
      moduleInstanceIDs = this.hostServerDataList.map((item) => {
        return item.ModuleInstanceID;
      });
    }
    if (allOrCurrent === "select") {
      this.hostServerDataListAll.forEach((item) => {
        if (item.checked) moduleInstanceIDs.push(item.ModuleInstanceID);
      });
    }

    this.exportLoading = 1;
    let url = `${config.webServer}instance/exportInstance.do`;
    let that = this;
    var xhr = new XMLHttpRequest();
    xhr.open("post", url, true);
    xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhr.responseType = "blob"; // 返回类型blob
    xhr.withCredentials = true;
    xhr.send(
      `moduleID=${this.module_id}&maintainGroupID=${this.maintainGroupID}&needRelationship=${needRelationship}` +
        `&relationshipIDs=${relationshipIDs.join(
          ","
        )}&isResourceExport=true&moduleInstanceIDs=${moduleInstanceIDs.join(
          ","
        )}`
    );
    xhr.onreadystatechange = function () {
      if (xhr.readyState == 4 && xhr.status == 200) {
        var blob = xhr.response;
        var fileName = `${that.tabName}实例.xls`;
        if (window.navigator.msSaveOrOpenBlob) {
          // IE浏览器下
          navigator.msSaveBlob(blob, fileName);
        } else {
          var link = document.createElement("a");
          link.href = window.URL.createObjectURL(blob);
          link.download = fileName;
          link.click();
          window.URL.revokeObjectURL(link.href);
        }
        that.exportLoading = 0;
      }
    };
  }

  /**
   * 变更记录
   */
  showAssetAuthUserInfo(): void {
    if (this.selectedIDs.length === 0) {
      return toastr["warning"]("请选择一台主机");
    }
    if (this.selectedIDs.length > 1) {
      return toastr["warning"]("仅支持单主机查询");
    }
    const hostInfo = this.modalList[0] || {};
    const ip = hostInfo["IP"];
    if (!ip) {
      return toastr["warning"]("当前主机缺少IP信息");
    }
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    const url = `instance/getAssetAuthUserInfoByIp.do?ip=${ip}`;
    this.CmdbService.getDataByFullUrl(url).subscribe(
      (data) => {
        layer.close(this.wait);
        if (data["code"] === "000000") {
          this.assetAuthInfoList = (data.data || []).map((item: any) => {
            return {
              ...item,
              authList: this.normalizeAssetAuthUsers(item.auths),
            };
          });
          this.openAssetAuthLayer(ip);
        } else {
          toastr["warning"](data["message"] || "查询失败");
        }
      },
      () => {
        layer.close(this.wait);
        toastr["error"]("查询堡垒机授权人员失败");
      }
    );
  }

  normalizeAssetAuthUsers(auths: any): Array<string> {
    const authArray = Array.isArray(auths) ? auths : [auths];
    const userList: Array<string> = [];
    authArray.forEach((item: any) => {
      if (item === null || item === undefined) {
        return;
      }
      item
        .toString()
        .split(",")
        .map((user: string) => user.trim())
        .filter((user: string) => user.length > 0)
        .forEach((user: string) => {
          if (userList.indexOf(user) === -1) {
            userList.push(user);
          }
        });
    });
    return userList;
  }

  openAssetAuthLayer(ip: string): void {
    if (this.assetAuthLayerIndex !== -1) {
      layer.close(this.assetAuthLayerIndex);
    }
    const title = "堡垒机授权人员清单" + (ip ? ` - ${ip}` : "");
    setTimeout(() => {
      this.assetAuthLayerIndex = layer.open({
        type: 1,
        title: [title, "text-align: left;font-size: 18px;font-weight: 600"],
        content: $(`#assetAuthInfo`),
        area: ["1400px", "620px"],
        shade: 0,
        maxmin: false,
        moveOut: true,
        offset: "auto",
        zIndex: layer.zIndex,
        success: function (layero: any) {
          layer.setTop(layero);
        },
        end: () => {
          this.assetAuthLayerIndex = -1;
          $("#assetAuthInfo").css({ display: "none" });
        },
      });
    }, 0);
  }

  getRecord() {
    this.modifiedpageIndex = 1;
    let username = this.validateFormServer.value.username || "";
    let typeValue = this.validateFormServer.value.typeValue || "";
    this.modifiedloading = true;
    let url = `warehouse/getRecord.do?moduleID=${this.module_id}&instanceID=${this.ModuleInstanceID}&startTime=${this.startTime}&endTime=${this.endTime}&username=${username}&type=${typeValue}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.modifiedListAll.splice(0);
        data.data.forEach((item: any) => {
          item["info"] =
            (item["description"] &&
              item["description"].match(/(?<=\[).*?(?=\])/g)) ||
            [];
          // 判断变更类型
          const arr = ["新增", "修改", "删除"];
          arr.forEach((ele) => {
            if (item["content"].indexOf(ele) !== -1) {
              item["attr"] = ele;
            }
          });
          if (item.description == null) {
            const T = {
              user: item.content.substring(0, item.content.indexOf(" ")),
              type: "",
              oldData: "",
              newData: item.content.substring(
                item.content.indexOf(" "),
                item.content.length
              ),
              time: item.time,
              changeFormNumber: item.changeFormNumber,
              attr: item.attr,
            };
            this.modifiedListAll.push(T);
          } else {
            var fit = item.content
              .substring(item.content.indexOf(" "), item.content.indexOf("关"))
              .trim();
            if (fit == "删除" || fit == "新增" || fit == "新增-待审批") {
              const L = {
                user: item.content.substring(0, item.content.indexOf(" ")),
                type: " ",
                oldData: item.content
                  .substring(
                    item.content.indexOf(" "),
                    item.content.indexOf("系") + 1
                  )
                  .trim(),
                newData: item.description.substring(
                  item.description.indexOf("与"),
                  item.description.indexOf("系") + 1
                ),
                time: item.time,
                changeFormNumber: item.changeFormNumber,
                attr: item.attr,
              };
              this.modifiedListAll.push(L);
            } else {
              if (item.description.indexOf("[") != -1) {
                for (let temp of item.description.split("，")) {
                  if (temp.length > 0) {
                    temp = temp + "，";
                    const T = {
                      user: item.content.substring(
                        0,
                        item.content.indexOf(" ")
                      ),
                      type: temp.substring(
                        temp.indexOf("[") + 1,
                        temp.indexOf("]由")
                      ),
                      oldData: temp.substring(
                        temp.indexOf("由[") + 2,
                        temp.indexOf("]改")
                      ),
                      newData: temp.substring(
                        temp.indexOf("为[") + 2,
                        temp.indexOf("]，")
                      ),
                      time: item.time,
                      changeFormNumber: item.changeFormNumber,
                      attr: item.attr,
                    };
                    this.modifiedListAll.push(T);
                  }
                }
              } else {
                const T = {
                  user: item.content.substring(0, item.content.indexOf(" ")),
                  type: "",
                  oldData: "",
                  newData: item.description,
                  time: item.time,
                  changeFormNumber: item.changeFormNumber,
                  attr: item.attr,
                };
                this.modifiedListAll.push(T);
              }
            }
          }
        });
        this.modifiedtotal = this.modifiedListAll.length;
        this.modifiedpageIndex = 1;
        this.initModifiedData();
      }
      this.modifiedloading = false;
    });
  }
  initModifiedData() {
    this.modifiedList = this.modifiedListAll.slice(
      (this.modifiedpageIndex - 1) * this.modifiedpageSize,
      this.modifiedpageIndex * this.modifiedpageSize
    );
  }
  resetSearch() {
    this.validateFormServer.reset();
  }
  queryModification() {
    this.getRecord();
  }

  /**
   * 调整拓扑归属
   */
  // 操作前所属拓扑
  topoSys: Array<any> = [];
  toTransfer() {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    if (this.selectedIDs.length === 0) {
      return toastr["warning"]("请选择要转移的实例");
    }
    this.title = "调整拓扑归属";
    let list: any = [];
    list = JSON.parse(JSON.stringify(this.dispatchBizList));
    this.allNodes = [new NzTreeNode(list)];

    this.showLayerContainer();
    this.topoSys = this.modalList[0]["所属拓扑组件ID列表"];
    this.getCheckedKey(this.allNodes, this.topoSys);
  }

  getCheckedKey(arr: any, topoSys: any, clear: boolean = false) {
    arr.map(
      (res: {
        title: string;
        origin: any;
        checked: boolean;
        id: any;
        key: any;
        children: string | any[];
      }) => {
        // 清除组件
        if (clear) {
          res.origin.checked = this.selectedList.some((ele: any) => {
            return ele.key === res.key;
          });
        } else {
          // 默认带出所属拓扑
          // 未分派需要单独校验
          if (
            (topoSys && topoSys.includes(res.origin.id + "")) ||
            (topoSys === null && res.origin.id === "" && res.title === "未分派")
          ) {
            res.origin.checked = true;
            this.checkboxChange(res, true);
          }
        }
        return {
          res,
          children:
            res.children && this.getCheckedKey(res.children, topoSys, clear),
        };
      }
    );
  }
  /**
   * 选中节点
   * @param $event
   */
  selectedList: Array<any> = [];
  selectedNode: Object = {};
  chengeCheckbox(node: any) {
    let origin = node.origin;

    if (node.parentNode.parentNode.parentNode) {
      // 四层
      this.selectedNode[origin.key] = {
        ...origin,
        parentTitle: `${node.parentNode.parentNode.parentNode.title}/${node.parentNode.parentNode.title}/${node.parentNode.title}`,
      };
    } else {
      // 三层
      this.selectedNode[origin.key] = {
        ...origin,
        parentTitle: `${node.parentNode.parentNode.title}/${node.parentNode.title}`,
      };
    }

    this.selectedList = [];
    Object.keys(this.selectedNode).forEach((ele) => {
      if (this.selectedNode[ele].checked) {
        this.selectedList.push(this.selectedNode[ele]);
      }
    });
  }
  checkboxChange(node: any, $event: any) {
    let origin = node.origin;
    // 如果当前已选择列表中有未分派 || 选择了未分派 清除当前所选
    if (
      (this.selectedList.length && this.selectedList[0].id === "") ||
      (origin.id === "" && $event)
    ) {
      this.removeAllSelect();
      origin.checked = $event;
    }

    this.chengeCheckbox(node);
  }

  /**
   * 取消转移
   */
  cancelTransfer() {
    layer.close(this.layerIndex);
  }

  @Output() private getTopo = new EventEmitter<string>();
  // 调整拓扑归属
  adjustHostAssignment() {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    let arr: Array<any> = [];
    this.selectedList.forEach((ele) => {
      if (ele.id !== "") arr.push(ele.id);
    });
    let url = `businessTopo/adjustHostAssignment.do?maintainGroupID=${
      this.maintainGroupID
    }&moduleID=${this.module_id}&hostIds=${JSON.stringify(this.selectedIDs)}
    &afterComponentIds=${JSON.stringify(arr)}
    &beforeComponentIds=${this.topoSys ? JSON.stringify(this.topoSys) : "[]"}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(this.layerIndex);
        this.getTopo.emit();
        toastr["success"]("调整成功");
      } else {
        toastr["error"](data.message);
      }
    });
  }
  showLayerContainer() {
    this.searchValue = "";
    this.selectedList = [];
    this.selectedNode = {};
    const that = this;
    setTimeout(() => {
      this.layerIndex = layer.open({
        type: 1,
        title: [
          this.title,
          "text-align: left;font-size: 18px;font-weight: 600",
        ],
        content: $(`#modalContainer`),
        area: ["1150px", "720px"],
        shade: 0,
        maxmin: false,
        moveOut: true,
        offset: "auto",
        zIndex: layer.zIndex,
        success: function (layero: any) {
          layer.setTop(layero);
        },
        end: function () {
          //右上角关闭回调
          that.validateFormServer.reset();
        },
      });
    }, 500);
  }

  checkTopoOperationPermission() {
    if (this.canOperateTopo) {
      return true;
    }
    toastr["warning"]("自定义授权人员仅允许查看资源，不能执行拓扑操作");
    return false;
  }
  /**
   * 移除当前组件信息
   */
  removeSelect(row: any) {
    this.selectedList = this.selectedList.filter((ele) => {
      return ele.key !== row.key;
    });
    this.clearSelectedNodes();
  }
  /**
   * 移除所有已选中组件
   */
  removeAllSelect() {
    this.selectedNode = {};
    this.selectedList = [];
    this.clearSelectedNodes();
  }
  /**
   * 清除组件时，清除左侧树节点选中数据
   */
  clearSelectedNodes() {
    this.getCheckedKey(this.allNodes, [], true);
  }
  /**
   * 全选所有页
   */
  isAll: boolean = false;
  seleceAllPage() {
    this.isAll = !this.isAll;
    this.hostServerDataListAll.forEach((value) => (value.checked = this.isAll));

    this.refreshStatus();
  }

  // 批量调整所属应用系统
  openEditSys = false;
  appSystemId: any = null;
  compareFn = (o1: any, o2: any) => {
    return o1 && o2 ? o1.maintainGroupId === o2.maintainGroupId : o1 === o2;
  };
  changeEditSys() {
    if (this.selectedIDs.length === 0) {
      return toastr["warning"](`请选择主机`);
    }
    this.getInsRef({attributesName:"所属应用系统"}, this.selectedIDs.join(','));
    this.appSystemId = null;
    this.openEditSys = true;
  }
  handleOk() {
    if (!this.appSystemId) {
      return toastr["warning"]("请选择调整所属应用系统");
    }
    this.saveAttrInfo();
  }
  nzOnCancel() {
    this.openEditSys = false;
  }
}
