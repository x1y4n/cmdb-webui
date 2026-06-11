import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { Observable } from "rxjs/Observable";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import {
  NzFormatEmitEvent,
  NzTreeComponent,
  NzTreeNode,
  UploadFile,
} from "ng-zorro-antd";

import { UUID } from "angular2-uuid";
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

@Component({
  selector: "hostserver-main",
  templateUrl: "./../view/hostserver-main.component.html",
  styleUrls: ["./base-style.css", "./style.css"],
})
export class HostserverMainComponent
  implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild("nzTree") nzTree: NzTreeComponent;
  @ViewChild("treeContent") treeContent: ElementRef;
  @ViewChild("topoContainer") topoContainer: ElementRef;
  constructor(
    private CmdbService: CmdbService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.validateForm = this.fb.group({
      name: ["", [Validators.required], [this.nameValidator]],
      type: [null],
      description: [""],
    });
  }
  maintaingrouplist: Array<any> = [];
  maintainGroupID: number = 0;
  groupName: string = "";
  nzSelectedIndex: number = 0;
  nodeInfo: Object = {}; // 当前选中的节点

  currentAddNode: Object = {}; // 当前新建的节点

  keyword: string = "";
  expandKeys: Array<any> = [];
  // checkedKeys: Array<any> = [];
  // selectedKeys: Array<any> = [];
  nodes: any = [];

  topoList: any = {};
  copyFocusContext: any = null;
  treeScrollTimer: any = null;

  dispatchBizList: any = []; // 业务组件信息
  // unDispatchList: any = [];
  treeLoading: boolean = false;
  //页面的高度自适应
  pageHeight: number;
  pageWeight: Number;
  topoAsideWidth: number = 260;
  topoAsideDefaultWidth: number = 260;
  topoAsideMinWidth: number = 220;
  topoAsideMaxWidth: number = 620;
  topoContentMinWidth: number = 420;
  topoResizerWidth: number = 6;
  isTopoAsideResizing: boolean = false;
  private topoResizeStartX: number = 0;
  private topoResizeStartWidth: number = 260;
  private bodyCursor: string = "";
  private bodyUserSelect: string = "";

  // 同步
  isShowSync: boolean = false;
  // 自定义授权人员只允许查看资源，不允许执行同步、拓扑树编辑、调整拓扑归属等写操作。
  canOperateTopo: boolean = false;
  // 划分资源
  loading: boolean = false;
  divideResourcesVisible: boolean = false;
  currentNode: any = {}; //当前选中的 node
  filter: object = { moduleID: 83 };
  allChecked: boolean = false; //表格默认选中状态
  indeterminate: boolean = false; //表格默认选中状态
  columnList: Array<any> = [
    //划分资源表头
    { prop: "IP" },
    { prop: "名称" },
    {
      prop: "状态",
    },
    { prop: "所属拓扑" },
  ];

  serverpageIndex: number = 1;
  serverpageSize: number = 15;
  servertotal: Number = 0;
  pageSizeOptions: Array<number> = [10, 15, 20, 30, 40, 50];
  listData: Array<any> = [];

  radioValue: any = 83;
  selectedList: object = {}; //当前已选ip 列表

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
        this.topoAsideWidth = this.clampTopoAsideWidth(this.topoAsideWidth);
      });
    let that = this;
    // 初次进入调用两次问题接口不能及时响应

    let routeParams = this.route.snapshot.params;
    let url = that.route.snapshot["_routerState"].url;
    if (url === "/main/sync-topo") {
      let id = localStorage.getItem("maintainGroupID");
      that.getMaintainGroupByUser(+id);
    } else {
      // that.getMaintainGroupByUser(32);
      if (+routeParams.id !== -1) {
        that.getMaintainGroupByUser(+routeParams.id);
      } else {
        that.getMaintainGroupByUser(null);
      }
    }
    // that.route.queryParams.subscribe((item: any) => {

    // });
    // 获取模块或组件的type列表
    that.getTypeList("cluster");
    that.getTypeList("component");
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.restoreTopoAsideWidth();
    }, 0);
  }

  ngOnDestroy() {
    if (this.isTopoAsideResizing) {
      this.isTopoAsideResizing = false;
      this.restoreBodyResizeStyle();
    }
  }

  getTooltipTitle(groupID: number) {
    let group = this.maintaingrouplist.find((item) => item.maintainGroupID === groupID);
    return group ? group.groupName : "";
  }

  getTopoAsideStorageKey() {
    return `cmdb.hostserver.topoAsideWidth.${this.maintainGroupID || "default"}`;
  }

  getTopoContainerWidth() {
    if (this.topoContainer && this.topoContainer.nativeElement) {
      return this.topoContainer.nativeElement.clientWidth;
    }
    return document.documentElement.clientWidth - 235;
  }

  clampTopoAsideWidth(width: number) {
    const containerWidth = this.getTopoContainerWidth();
    let maxWidth = Math.min(
      this.topoAsideMaxWidth,
      containerWidth - this.topoContentMinWidth - this.topoResizerWidth
    );
    if (maxWidth < this.topoAsideMinWidth) {
      maxWidth = this.topoAsideMinWidth;
    }
    if (!width || isNaN(width)) {
      width = this.topoAsideDefaultWidth;
    }
    return Math.min(Math.max(width, this.topoAsideMinWidth), maxWidth);
  }

  restoreTopoAsideWidth() {
    let width = this.topoAsideDefaultWidth;
    try {
      const savedWidth = localStorage.getItem(this.getTopoAsideStorageKey());
      const parsedWidth = parseInt(savedWidth, 10);
      if (!isNaN(parsedWidth)) {
        width = parsedWidth;
      }
    } catch (error) {
      width = this.topoAsideDefaultWidth;
    }
    this.topoAsideWidth = this.clampTopoAsideWidth(width);
  }

  saveTopoAsideWidth() {
    if (!this.maintainGroupID) {
      return;
    }
    try {
      localStorage.setItem(
        this.getTopoAsideStorageKey(),
        `${this.topoAsideWidth}`
      );
    } catch (error) {}
  }

  startResizeTopoAside(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    // 记录拖拽起点，后续移动时按鼠标偏移实时计算左侧拓扑树宽度
    this.isTopoAsideResizing = true;
    this.topoResizeStartX = event.clientX;
    this.topoResizeStartWidth = this.topoAsideWidth;
    this.bodyCursor = document.body.style.cursor;
    this.bodyUserSelect = document.body.style["userSelect"];
    document.body.style.cursor = "col-resize";
    document.body.style["userSelect"] = "none";
  }

  restoreBodyResizeStyle() {
    document.body.style.cursor = this.bodyCursor;
    document.body.style["userSelect"] = this.bodyUserSelect;
  }

  @HostListener("document:mousemove", ["$event"])
  onTopoResizeMove(event: MouseEvent) {
    if (!this.isTopoAsideResizing) {
      return;
    }
    const nextWidth =
      this.topoResizeStartWidth + event.clientX - this.topoResizeStartX;
    this.topoAsideWidth = this.clampTopoAsideWidth(nextWidth);
  }

  @HostListener("document:mouseup")
  @HostListener("window:blur")
  endResizeTopoAside() {
    if (!this.isTopoAsideResizing) {
      return;
    }
    // 鼠标松开后保存当前维护组宽度，下次进入同维护组时恢复
    this.isTopoAsideResizing = false;
    this.restoreBodyResizeStyle();
    this.saveTopoAsideWidth();
  }

  // 导出
  downLoad(): void {
    let url =
      "instance/exportMaintainGroupResource.do?maintainGroupID=" +
      this.maintainGroupID;
    window.open(config.webServer + url);
  }
  // 导入
  tipType: string = "";
  tipMsg: string = "";
  fileList: UploadFile[] = [];
  hostList: Array<any> = [];
  beforeUpload = (file: UploadFile): any => {
    this.fileList = [];
    if (file.name.indexOf(".xlsx") > 0 || file.name.indexOf(".xls") > 0) {
      this.fileList.push(file);
      this.handleUpload("import");
    } else {
      toastr["warning"]("文件格式错误", "提示：");
    }
    return false;
  };
  handleUpload(importMode: string): void {
    let file: any = this.fileList[0];
    let formData = new FormData();
    formData.append("importMode", importMode);
    formData.append("maintainGroupID", this.maintainGroupID + "");
    formData.append("file", file, file.name);
    // 开始上传
    let url = "instance/importMaintainGroupResource.do";
    this.CmdbService.postFileByFullUrl(url, formData).subscribe((data) => {
      if (data["code"] == "000000") {
        if (data.data === "Success") {
          this.tipType = "success";
          this.getBusinessTopoBySystemID();
        } else {
          this.tipType = "warning";
          this.hostList = data.data.resultSet;
        }
      } else {
        this.tipMsg = data.message;
        this.tipType = "error";
      }
      setTimeout(() => {
        if (this.tipType === "success") {
          this.tipType = "";
        }
      }, 3000);
    });
  }
  tipClose() {
    this.tipType = "";
  }
  // 打开同步页面
  openSyncTopo() {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    // localStorage.setItem("maintainGroupID", this.maintainGroupID + "");
    window.open(`#/main/sync-topo/${this.maintainGroupID}`, "_blank");
  }
  // 获取同步按钮是否显示
  getArchSyncSeeting() {
    this.CmdbService.getDataByFullUrl(
      `/businessTopo/getArchSyncSeeting.do?bizId=${this.maintainGroupID}`
    ).subscribe((data) => {
      this.isShowSync = data.data && this.canOperateTopo;
    });
  }
  getCurrentMaintainGroup() {
    return this.maintaingrouplist.find(
      (res) => +res.maintainGroupID === +this.maintainGroupID
    );
  }
  isTruthy(value: any) {
    return value === true || value === "true" || value === 1 || value === "1";
  }
  updateTopoPermission() {
    const group = this.getCurrentMaintainGroup();
    this.canOperateTopo = !!group && this.isTruthy(group.canOperateTopo);
    if (!this.canOperateTopo) {
      this.isShowSync = false;
    }
  }
  checkTopoOperationPermission() {
    if (this.canOperateTopo) {
      return true;
    }
    toastr["warning"]("自定义授权人员仅允许查看资源，不能执行拓扑操作");
    return false;
  }
  // 获取groupName
  findGroupName() {
    let group = this.maintaingrouplist.find(
      (res) => res.maintainGroupID === this.maintainGroupID
    );
    if (group) {
      this.groupName = group.groupName;
    }
  }
  /**
   * 获取当前用户的维护组,如果名下有维护组，则取第一个维护组的数据
   */
  getMaintainGroupByUser(maintainGroupID: number) {
    let url = "maintainGroupMember/getMaintainGroupByUser.do";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        if (!data.data || data.data.length === 0) {
          let userName = this.CmdbService.getUserName();
          toastr["warning"](
            `${userName}名下在CMDB中未找到任何维护组，如需维护主机服务器信息，请联系CMDB管理员创建维护组`
          );
        }
        data.data.map((obj: Object) => {
          obj["groupName"] =
            "[" + obj["maintainGroupID"] + "]" + obj["groupName"];
        });
        this.maintaingrouplist = data.data;
        if (data.data.length > 0) {
          this.maintainGroupID = maintainGroupID
            ? maintainGroupID
            : data.data[0].maintainGroupID;
          this.restoreTopoAsideWidth();
          this.findGroupName();
          this.updateTopoPermission();
          // 获取设备类型
          this.getModuleByGroupID();
          this.isArch4LevelSync();
          this.getBusinessTopoBySystemID();
          this.getArchSyncSeeting();
        }
      }
    });
  }
  // isServerMaintainGroup: Boolean = false;

  /**
   * 切换维护组
   */
  maintainGroupChange() {
    this.nodeInfo = {};
    this.copyFocusContext = null;
    this.restoreTopoAsideWidth();
    this.findGroupName();
    this.updateTopoPermission();
    this.keyword = "";
    this.isArch4LevelSync();
    this.getBusinessTopoBySystemID();
    this.getArchSyncSeeting();
    // 获取设备类型
    this.getModuleByGroupID();
  }
  nzSelectedIndexChange(index: number) {
    this.nzSelectedIndex = index;
  }
  /**
   * isArch4LevelSync.do 4层是true  3层是false
   * 获取是否已同步4层拓扑接
   */
  isArch4Level = false;
  isArch4LevelSync() {
    let url = `businessTopo/isArch4LevelSync.do?bizId=${this.maintainGroupID}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.isArch4Level = data.data;
      }
    });
  }
  module_id: any = 83;
  selectChange(index: any) {
    let moduleID = this.tabsTypes[index].moduleID;
    if (moduleID) {
      this.module_id = moduleID;
      this.getBusinessTopoBySystemID(true);
    }
  }

  /**
   * 获取当前系统的拓扑树结构
   */
  getBusinessTopoBySystemID(isClearNodeInfo?: boolean) {
    this.treeLoading = true;
    if (isClearNodeInfo) {
      this.nodeInfo = {};
      this.copyFocusContext = null;
    }
    // let url = `businessTopo/getBusinessTopoBySystemID.do?bizId=${this.maintainGroupID}`;
    let url = `businessTopo/getBusiness4TopoBySystemID.do?bizId=${this.maintainGroupID}&moduleId=${this.module_id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.dealTeeList(data.data);
        this.getMaintainMember(this.nodeInfo);
        this.getInstanceListByGroupID();
      }
      this.treeLoading = false;
    });
  }
  /**
   * 处理树状节点相关数据
   */
  dealTeeList(data: Array<any>) {
    this.topoList = {
      title: this.groupName,
      id: this.maintainGroupID,
      objType: "biz",
      number: 0,
      key: UUID.UUID(),
      children: [],
      selected: this.nodeInfo["id"] ? false : true,
    };
    const undispatch = {
      title: "未分派模块",
      id: "",
      objType: "cluster",
      number: 0,
      key: UUID.UUID(),
      children: [
        this.isArch4Level
          ? {
              title: "未分派节点",
              id: "",
              objType: "node",
              number: 0,
              key: UUID.UUID(),
              children: [
                {
                  title: "未分派",
                  id: "",
                  objType: "component",
                  number: 0,
                  key: UUID.UUID(),
                  isLeaf: true,
                },
              ],
            }
          : {
              title: "未分派",
              id: "",
              objType: "component",
              number: 0,
              key: UUID.UUID(),
              isLeaf: true,
            },
      ],
    };

    this.expandKeys = [this.topoList.key];
    this.topoList["children"] = this.getChildren(data);
    // 添加未分派模块和未分派组件信息
    this.topoList["children"].unshift(undispatch);
    this.restoreTreeFocus();
    this.nodes = [new NzTreeNode(this.topoList)];
    this.dispatchBizList = JSON.parse(JSON.stringify(this.topoList));
    this.scheduleScrollToSelectedTreeNode();
  }
  // 处理节点和组件层级
  getChildren(list: any) {
    if (!list) return;
    return list.map(
      (res: {
        description: any;
        hostNum: any;
        type: any;
        id: any;
        vertexAndCountHostList: any;
        name: any;
        componentAndCountHostList: any;
      }) => {
        let data = { objType: "" };
        let children_list: string | any[] = [];
        if (res.vertexAndCountHostList) {
          data.objType = "cluster";
          children_list = this.getChildren(res.vertexAndCountHostList);
        } else if (res.componentAndCountHostList) {
          if (!this.isArch4Level) {
            data.objType = "cluster";
          } else {
            data.objType = "node";
          }
          children_list = this.getChildren(res.componentAndCountHostList);
        } else {
          data.objType = "component";
        }
        let node = {
          ...res,
          ...data,
          title: res.name,
          id: res.id,
          number: res.hostNum,
          key: UUID.UUID(),
          type: res.type,
          description: res.description,
          selected: this.nodeInfo["id"] === res.id,
          children: children_list,
          isLeaf: !children_list || children_list.length === 0,
        };

        return node;
      }
    );
  }
  /**
   * 查询未分派的主机数
   */
  getInstanceListByGroupID() {
    let url =
      `businessTopo/getSystemLevelNumByID.do?moduleId=${this.module_id}` +
      `&bizId=${this.maintainGroupID}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.topoList.number = data.data.systemNum;

        this.topoList.children[0].number = data.data.wfpNum;
        if (this.isArch4Level) {
          this.topoList.children[0].children[0].number = data.data.wfpNum;
          this.topoList.children[0].children[0].children[0].number =
            data.data.wfpNum;
        } else {
          this.topoList.children[0].number = data.data.wfpNum;
          this.topoList.children[0].children[0].number = data.data.wfpNum;
        }

        this.nodes = [new NzTreeNode(this.topoList)];
        this.scheduleScrollToSelectedTreeNode();
      } else {
        toastr["warning"](data["message"]);
      }
    });
  }
  /**
   * 选中当前节点
   * @param event
   */
  handleClick(event: NzFormatEmitEvent): void {
    this.nodeInfo = JSON.parse(JSON.stringify(event.node.origin));
    if (event.node.origin.objType === "biz") {
      this.getMaintainMember(event.node.origin);
    }
  }
  getMaintainMember(nodeinfo: object): void {
    let that = this;
    let url = `maintainGroupMember/getMaintainMember.do?maintainGroupID=${that.maintainGroupID}`;
    that.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        let arr: Array<any> = data.data.maintainGroupMemberID
          ? data.data.maintainGroupMemberID.split(",")
          : [];
        let ids: Array<any> = [];
        arr.forEach((ele) => {
          ids.push(+ele);
        });
        that.nodeInfo = {
          ...nodeinfo,
          ...data.data,
          groupMemberIDs: ids,
        };
      } else {
        toastr["warning"](data.message);
      }
    });
  } // 获取设备类型
  typeList: Array<any> = [];
  tabsTypes: Array<any> = [];
  getModuleByGroupID() {
    let url = `module/getSupportedModuleList.do?maintainGroupID=${this.maintainGroupID}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.tabsTypes = [
          ...data.data,
          { moduleName: "节点详情", type: 1 },
          { moduleName: "组件实例", type: 1 },
          { moduleName: "发现规则", type: 1 },
        ];
        this.typeList = data.data;
      } else {
        toastr["error"](data.message);
      }
    });
  }
  /**
   * 划分资源
   */

  // 排序
  hostSort(sort: { key: string; value: string }): void {
    this.filter["orderBy"] = sort.value ? sort.key : "";
    this.filter["order"] =
      sort.value === "descend" ? "desc" : sort.value === "ascend" ? "asc" : "";
    this.searchData();
  }

  // 搜索
  filtersOfStatus: Array<any> = [];
  searchData(reset: boolean = false, callback: () => void = () => {}): void {
    if (!this.currentNode.origin) return;
    this.loading = true;
    if (reset) {
      this.serverpageIndex = 1;
    }
    let params = {
      maintainGroupID: this.maintainGroupID,
      componentId: this.currentNode.origin.id,
      ...this.filter,
    };
    let url = "";
    Object.keys(params).forEach((res) => {
      if (url !== "") url += `&`;
      if (params[res] || res === "componentId") url += `${res}=${params[res]}`;
    });
    this.CmdbService.getDataByFullUrl(
      `maintainGroup/getInstanceListByGroupID3.do?${url}`
    ).subscribe((data: any) => {
      this.loading = false;
      if (data.code == "000000") {
        this.listData = data.data.resultSet;
        if (data.data.hostStatus) {
          this.filtersOfStatus = data.data.hostStatus.map(
            (res: { ZHUANGTAI_2553: any }) => {
              return { ...res, value: `'${res.ZHUANGTAI_2553}'` };
            }
          );
        }

        if (this.selectedList[this.filter["moduleID"]] && reset) {
          this.handleDefault();
        }
        if (callback) {
          callback();
        }
      } else {
        this.listData = [];
      }
    });
  }
  // changeIndex(reset: boolean = false): void {
  //   if (reset) {
  //     this.serverpageIndex = 1;
  //   }
  //   this.serverDataList = this.serverDataListAll.slice(
  //     this.serverpageSize * (this.serverpageIndex - 1),
  //     this.serverpageSize * this.serverpageIndex
  //   );
  //   this.refreshStatus();
  // }

  // 表格默认多选框
  handleDefault() {
    let disabled =
      this.currentNode.origin.id === "" && this.currentNode.title === "未分派";
    let list = this.selectedList[this.filter["moduleID"]];
    if (list) {
      let ids = list.map(
        (res: { ModuleInstanceID: any }) => res.ModuleInstanceID
      );
      this.listData = this.listData.map((res) => {
        return {
          ...res,
          checked: ids.includes(res.ModuleInstanceID),
          disabled: ids.includes(res.ModuleInstanceID) && disabled,
        };
      });

      this.refreshStatus();
    }
  }
  // 获取当前设备类型下 ip
  getcurrentIPlist(moduleID: any = 83) {
    let url = "";
    if (moduleID === 83) {
      url = "maintainGroup/getInstanceListByGroupID2.do";
    } else {
      url = "maintainGroup/getModuleInstanceList.do";
    }
    url +=
      `?moduleID=${moduleID}` +
      `&maintainGroupID=${this.maintainGroupID}&pageSize=10000&pageNum=1&order=&orderBy=` +
      `&keyword=&advancedSearch=` +
      `&status=&isVirtual=&depEnvironment=&bizStatus=&xinchuangOS=&componentId=${this.currentNode.origin.id}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.selectedList[moduleID] = data.data.resultSet;
        this.beforeAssign = JSON.parse(JSON.stringify(this.selectedList));

        this.handleDefault();
      }
    });
  }
  beforeAssign: any = {};
  modalInit() {
    this.searchData(false, () => {
      this.typeList.forEach((res: { moduleID: string | number }) => {
        this.selectedList[res.moduleID] = [];
        this.getcurrentIPlist(res.moduleID);
      });
    });
  }
  // 打开划分资源弹窗
  divideResources(node: any) {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    this.filter["moduleID"] = this.module_id;
    this.radioValue = this.module_id;
    this.currentNode = node;
    this.divideResourcesVisible = true;
    this.modalInit();
  }
  // 关闭划分资源弹窗
  divideResourcesCancel() {
    this.divideResourcesVisible = false;
    this.listData = [];
    this.selectedList = {};
    this.beforeAssign = {};
    // this.filter = { moduleID: 83 };
  }
  // 单条取消
  removeSelect(row: any) {
    if (row) this.checkAll(false, row.ModuleInstanceID);
  }
  // 全选当前页
  currentPageCheck(value: boolean) {
    let start = this.serverpageSize * (this.serverpageIndex - 1);
    let end = this.serverpageSize * this.serverpageIndex;
    this.listData.forEach((data, index) => {
      if (index >= start && index < end) {
        if (!data.disabled) {
          this.checkStatus(value, data);
          data.checked = value;
        }
      }
    });
  }
  // 清除表格全选按钮
  checkAll(value: boolean, id: any): void {
    let key: any = this.radioValue;

    let disabled =
      this.currentNode.origin.id === "" && this.currentNode.title === "未分派";
    if (this.filter["moduleID"] !== key && disabled) {
      // 左侧筛选的类型 和 右侧选中的类型 不一致 并且当前选择层级为未分派 只清空有所属拓扑的机器
      this.selectedList[key] = this.selectedList[key].filter(
        (res: { [x: string]: any }) => !res["所属拓扑"]
      );
      return;
    } else if (this.filter["moduleID"] !== key) {
      // 左侧筛选的类型 和 右侧选中的类型 不一致时直接清空右侧
      this.selectedList[key] = [];
      return;
    }
    this.listData.forEach((data) => {
      // 单个取消
      if (id === data.ModuleInstanceID && !data.disabled) {
        data.checked = value;
        this.checkStatus(value, data);
      }
      // 全部取消(只取消当前radioValue下的)
      if (!id && data.moduleID === key && data.checked && !data.disabled) {
        data.checked = value;
        this.checkStatus(value, data);
      }
    });
    this.refreshStatus();
  }
  // 表格全选按钮状态
  refreshStatus(): void {
    const allChecked = this.listData
      .filter((value) => !value.disabled)
      .every((value) => value.checked === true);
    const allUnChecked = this.listData
      .filter((value) => !value.disabled)
      .every((value) => !value.checked);
    this.allChecked = allChecked;
    this.indeterminate = !allChecked && !allUnChecked;
  }
  // 单条选择
  checkStatus(value: boolean, row: any) {
    let key: any = this.filter["moduleID"];
    let list = this.selectedList[key] || [];
    let index = list.findIndex(
      (res: any) => res["ModuleInstanceID"] === row["ModuleInstanceID"]
    );
    if (value && index === -1) {
      list.push(row);
    } else if (index !== -1 && !value) {
      this.selectedList[key] = list.filter(
        (res: any) => res["ModuleInstanceID"] !== row["ModuleInstanceID"]
      );
    }
  }

  /**
   * 全选所有页
   */
  isAll: boolean = false;
  seleceAllPage() {
    this.isAll = !this.isAll;
    this.listData.forEach((value) => {
      if (!value.disabled) {
        value.checked = this.isAll;
        this.checkStatus(this.isAll, value);
      }
    });
    this.refreshStatus();
  }
  getParamsIp(mapList: any) {
    let assign = {};
    Object.keys(mapList).forEach((res) => {
      assign[res] = mapList[res].map(
        (res: { ModuleInstanceID: any }) => res.ModuleInstanceID
      );
    });
    return assign;
  }
  // setSelectAndNum(list: Array<any> = this.nodes) {
  //   list.forEach((res) => {
  //     if ((res.key = this.currentNode.key)) {
  //       res.origin.number = this.currentNode.number;
  //       res.origin.selected = true;
  //     }

  //     if (res.children.length) {
  //       this.setSelectAndNum(res.children);
  //     }
  //   });
  // }
  getRandomNumber(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  normalizeNodeId(id: any) {
    return id === undefined || id === null ? "" : `${id}`;
  }
  isSameTreeNode(node: any, id: any, objType?: string) {
    if (!node) return false;
    if (objType && node.objType !== objType) return false;
    return this.normalizeNodeId(node.id) === this.normalizeNodeId(id);
  }
  findNodePath(
    list: Array<any>,
    matcher: (node: any) => boolean,
    path: Array<any> = []
  ): any {
    if (!list || !list.length) return null;
    for (let i = 0; i < list.length; i++) {
      const node = list[i];
      const currentPath = path.concat(node);
      if (matcher(node)) {
        return {
          node,
          path: currentPath,
        };
      }
      const childResult: any = this.findNodePath(
        node.children || [],
        matcher,
        currentPath
      );
      if (childResult) {
        return childResult;
      }
    }
    return null;
  }
  clearSelectedNode(list: Array<any> = []) {
    list.forEach((node) => {
      node.selected = false;
      if (node.children && node.children.length) {
        this.clearSelectedNode(node.children);
      }
    });
  }
  buildExpandKeys(path: Array<any>, includeTarget: boolean = false) {
    const keys: Array<any> = [];
    const endIndex = includeTarget ? path.length : path.length - 1;
    for (let i = 0; i < endIndex; i++) {
      if (path[i] && path[i].key && keys.indexOf(path[i].key) === -1) {
        keys.push(path[i].key);
      }
    }
    if (!keys.length && this.topoList.key) {
      keys.push(this.topoList.key);
    }
    return keys;
  }
  createCopyFocusContext(node: any) {
    const parentNode = node.getParentNode ? node.getParentNode() : null;
    return {
      sourceId: node.origin.id,
      sourceObjType: node.origin.objType,
      parentId: parentNode ? parentNode.origin.id : this.maintainGroupID,
      parentObjType: parentNode ? parentNode.origin.objType : "biz",
      siblingIds: parentNode
        ? parentNode.children.map((child: any) => this.normalizeNodeId(child.origin.id))
        : [],
    };
  }
  findCopiedNode(parentNode: any, beforeSiblingIds: Array<any> = []) {
    if (!parentNode || !parentNode.children) return null;
    const siblingMap = {};
    beforeSiblingIds.forEach((id) => {
      siblingMap[id] = true;
    });
    const newChildren = parentNode.children.filter(
      (child: any) => !siblingMap[this.normalizeNodeId(child.id)]
    );
    return newChildren.length === 1 ? newChildren[0] : null;
  }
  resolveTreeFocusTarget() {
    if (this.copyFocusContext) {
      const copyFocusContext = this.copyFocusContext;
      const parentResult = this.findNodePath(
        [this.topoList],
        (node) =>
          this.isSameTreeNode(
            node,
            copyFocusContext.parentId,
            copyFocusContext.parentObjType
          )
      );
      this.copyFocusContext = null;
      if (parentResult) {
        const copiedNode = this.findCopiedNode(
          parentResult.node,
          copyFocusContext.siblingIds
        );
        if (copiedNode) {
          return {
            node: copiedNode,
            path: parentResult.path.concat(copiedNode),
            includeTargetInExpand: false,
          };
        }
        return {
          node: parentResult.node,
          path: parentResult.path,
          includeTargetInExpand: true,
        };
      }
    }
    const currentResult =
      this.nodeInfo && this.nodeInfo["id"] !== undefined
        ? this.findNodePath(
            [this.topoList],
            (node) =>
              this.isSameTreeNode(node, this.nodeInfo["id"], this.nodeInfo["objType"])
          )
        : null;
    if (currentResult) {
      return {
        node: currentResult.node,
        path: currentResult.path,
        includeTargetInExpand: false,
      };
    }
    return {
      node: this.topoList,
      path: [this.topoList],
      includeTargetInExpand: true,
    };
  }
  restoreTreeFocus() {
    const focusTarget = this.resolveTreeFocusTarget();
    this.clearSelectedNode([this.topoList]);
    if (focusTarget && focusTarget.node) {
      focusTarget.node.selected = true;
      this.nodeInfo = focusTarget.node;
      this.expandKeys = this.buildExpandKeys(
        focusTarget.path,
        focusTarget.includeTargetInExpand
      );
    } else {
      this.nodeInfo = this.topoList;
      this.expandKeys = [this.topoList.key];
    }
  }
  scheduleScrollToSelectedTreeNode() {
    if (this.treeScrollTimer) {
      clearTimeout(this.treeScrollTimer);
    }
    this.treeScrollTimer = setTimeout(() => {
      if (!this.treeContent || !this.treeContent.nativeElement) {
        return;
      }
      const container = this.treeContent.nativeElement;
      const selectedNode = container.querySelector(".highlight-sel");
      if (!selectedNode) {
        return;
      }
      const containerRect = container.getBoundingClientRect();
      const nodeRect = selectedNode.getBoundingClientRect();
      if (nodeRect.top < containerRect.top) {
        container.scrollTop -= containerRect.top - nodeRect.top + 16;
      } else if (nodeRect.bottom > containerRect.bottom) {
        container.scrollTop += nodeRect.bottom - containerRect.bottom + 16;
      }
    }, 0);
  }
  // 划分资源确认
  assignHostByComponentId() {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    let url = `businessTopo/assignHostByComponentId.do`;
    let params = {
      maintainGroupID: this.maintainGroupID,
      componentId: this.currentNode.origin.id,
      beforeAssign: this.getParamsIp(this.beforeAssign),
      afterAssign: this.getParamsIp(this.selectedList),
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        // this.getBusinessTopoBySystemID();
        // this.setSelectAndNum();

        this.handleClick({
          node: this.currentNode,
          eventName: "",
          event: undefined,
        });
        toastr["success"]("调整成功");
        this.divideResourcesCancel();
      } else {
        toastr["error"](data.message);
      }
    });
  }
  /**
   * 同步
   * @param node
   */
  syncTopo(node: any) {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    const that = this;
    this.layerIndex = layer.open({
      type: 1,
      title: [
        "同步业务拓扑至蓝鲸",
        "text-align: left;font-size: 18px;font-weight: 600",
      ],
      content: $(`#newModel1`),
      btn: ["确定", "取消"],
      area: ["600px", "400px"],
      shade: 0,
      maxmin: false,
      moveOut: true,
      offset: "auto",
      zIndex: layer.zIndex,
      yes: function (layero: any) {
        let url = `businessTopo/bizTopoSyncToBk.do`;
        let params = {
          bizId: that.maintainGroupID,
        };
        that.CmdbService.postDataByFullUrl(
          url,
          params,
          "application/json"
        ).subscribe((data: any) => {
          if (data.code == "000000") {
            toastr["success"](data.message);
            layer.close(layer.index);
          } else {
            toastr["error"](data.message);
            layer.close(layer.index);
          }
        });
      },
      btn2: function (layero: any) {
        layer.close(this.wait);
      },
    });
  }

  /**
   * 新建节点
   * @param node
   */
  wait: any;
  layerIndex: number = -1;
  title: string = "";
  isEdit: boolean = false;
  addNode(node: any) {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    this.isEdit = false;
    if (node.origin.objType === "biz") {
      this.title = "新建模块";
      this.validateForm.patchValue({ type: this.clusterList[0] });
    } else {
      this.title = "新建组件";
      this.validateForm.patchValue({ type: this.componentList[0] });
    }
    this.currentAddNode = node.origin;
    this.visible = true;
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.showLayer();
  }
  /**
   * 复制节点
   * @param node
   */
  copyNode(node: any) {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    this.copyFocusContext = this.createCopyFocusContext(node);
    if (this.isArch4Level && node.origin.objType === "node") {
      let url = `businessTopo/copyVertex.do`;
      let params = {
        id: node.origin.id,
        clusterId: node.origin.clusterId,
      };
      this.CmdbService.postDataByFullUrl(
        url,
        params,
        "application/json"
      ).subscribe((data) => {
        if (data.code == "000000") {
          toastr["success"]("复制成功");
          this.getBusinessTopoBySystemID();
        } else {
          this.copyFocusContext = null;
          toastr["error"](data.message);
        }
      });
      return;
    }
    let url = `businessTopo/copyCluster.do`;
    let params = {
      bizId: this.maintainGroupID,
      clusterId: node.origin.id,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(this.layerIndex);
        toastr["success"]("复制成功");
        this.resetForms();
        this.getBusinessTopoBySystemID();
      } else {
        this.copyFocusContext = null;
        toastr["error"](data.message);
      }
    });
  }

  // 编辑节点
  editNode(nodeInfo: any) {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    this.isEdit = true;
    if (nodeInfo.objType === "cluster") {
      this.title = "编辑模块";
    } else if (nodeInfo.objType === "node") {
      this.title = "编辑节点";
    } else {
      this.title = "编辑组件";
    }
    this.validateForm.patchValue({
      name: nodeInfo.title,
      type: nodeInfo.type,
      description: nodeInfo.description,
    });
    this.nodeInfo = nodeInfo;
    this.visible = true;
    this.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    this.showLayer();
  }
  // 弹窗
  showLayer() {
    const that = this;
    setTimeout(() => {
      this.layerIndex = layer.open({
        type: 1,
        title: [
          this.title,
          "text-align: left;font-size: 18px;font-weight: 600",
        ],
        content: $(`#newModel`),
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
          that.resetForms();
          layer.close(that.wait);
        },
      });
    }, 500);
  }
  /**
   * topo树关键词查询
   */
  matchedKeyList: Array<any> = [];
  onSearchNode(name: string, e: any): void {}
  /**
   * 鼠标移入移出操作
   * @param isShow 是否展示新建按钮
   * @param node 当前节点
   */
  showAddButton(isShow: boolean, node: any) {
    node.isShow = this.canOperateTopo && isShow;
  }

  visible = false;
  isOkLoading = false;
  handleOk(): void {
    this.isOkLoading = true;
    window.setTimeout(() => {
      this.visible = false;
      this.isOkLoading = false;
    }, 3000);
  }

  handleCancel(): void {
    this.visible = false;
  }
  /**
   * 获取模块或组件的分类列表
   */
  clusterList: Array<any> = [];
  componentList: Array<any> = [];
  getTypeList(objType: string) {
    let url = `businessTopo/getTypeList.do?type=${objType}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        objType === "cluster"
          ? (this.clusterList = data.data)
          : (this.componentList = data.data);
      }
    });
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
  resetForm($event: any): void {
    $event.preventDefault();
    layer.close(this.layerIndex);
    this.validateForm.reset();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsPristine();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  }
  resetForms(): void {
    layer.close(this.layerIndex);
    this.validateForm.reset();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsPristine();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  }
  // 新建/编辑表单
  submitForm = ($event: any) => {
    $event.preventDefault();
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    if (this.isEdit) {
      if (this.nodeInfo["objType"] === "cluster") {
        // 模块
        this.updateCluster();
      } else if (this.nodeInfo["objType"] === "component") {
        // 组件
        this.updateComponent();
      } else {
        // 节点
        this.updateNode();
      }
    } else {
      this.currentAddNode["objType"] === "biz"
        ? this.addCluster()
        : this.addComponent();
    }
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsDirty();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  };
  /**
   * 新建模块/组件
   */
  addCluster() {
    const { value } = this.validateForm;
    if (value.name === "未分派模块")
      return toastr["error"]("未分派模块 此模块名在当前系统中已存在，请检查！");
    let url = `businessTopo/addCluster.do`;
    let params = {
      bizId: this.maintainGroupID,
      name: value.name,
      type: value.type,
      description: value.description,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(this.layerIndex);
        toastr["success"]("新建成功");
        this.resetForms();
        this.getBusinessTopoBySystemID();
      } else {
        toastr["error"](data.message);
      }
    });
  }
  addComponent() {
    const { value } = this.validateForm;
    let url = `businessTopo/addComponent.do`;
    let params = {
      bizId: this.maintainGroupID,
      clusterId: this.currentAddNode["id"],
      name: value.name,
      type: value.type,
      description: value.description,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(this.layerIndex);
        toastr["success"]("新建成功");
        this.resetForms();
        this.getBusinessTopoBySystemID();
      } else {
        toastr["error"](data.message);
      }
    });
  }
  // 编辑模块/组件
  updateCluster() {
    const { value } = this.validateForm;
    if (value.name === "未分派模块")
      return toastr["error"]("未分派模块 此模块名在当前系统中已存在，请检查！");
    let url = `businessTopo/updateCluster.do`;
    let params = {
      bizId: this.maintainGroupID,
      id: this.nodeInfo["id"],
      name: value.name,
      type: value.type,
      description: value.description,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(this.layerIndex);
        toastr["success"]("编辑成功");
        this.resetForms();
        this.getBusinessTopoBySystemID();
      } else {
        toastr["error"](data.message);
      }
    });
  }
  updateComponent() {
    const { value } = this.validateForm;
    let url = `businessTopo/updateComponent.do`;
    let params = {
      bizId: this.maintainGroupID,
      id: this.nodeInfo["id"],
      // clusterId: this.nodeInfo["clusterId"],
      // vertexId: this.nodeInfo["vertexId"],
      vertexIdOrClusterId: this.nodeInfo["vertexId"]
        ? this.nodeInfo["vertexId"]
        : this.nodeInfo["clusterId"],
      name: value.name,
      type: value.type,
      description: value.description,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(this.layerIndex);
        toastr["success"]("编辑成功");
        this.resetForms();
        this.getBusinessTopoBySystemID();
      } else {
        toastr["error"](data.message);
      }
    });
  }

  updateNode() {
    const { value } = this.validateForm;
    let url = `businessTopo/updateVertex.do`;
    let params = {
      bizId: this.maintainGroupID,
      id: this.nodeInfo["id"],
      clusterId: this.nodeInfo["clusterId"],
      name: value.name,
      type: value.type,
      description: value.description,
    };
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(this.layerIndex);
        toastr["success"]("编辑成功");
        this.resetForms();
        this.getBusinessTopoBySystemID();
      } else {
        toastr["error"](data.message);
      }
    });
  }
}
