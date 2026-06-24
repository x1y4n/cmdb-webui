import {
  Component,
  OnInit,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  ViewEncapsulation,
} from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { NzTreeNode } from "ng-zorro-antd";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { UUID } from "angular2-uuid";

registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

@Component({
  selector: "sync-topo",
  templateUrl: "./../view/sync-topo.component.html",
  styleUrls: ["sync-topo.css"],
})
export class SyncTopoComponent implements OnChanges, OnInit {
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private CmdbService: CmdbService
  ) {}

  // @Input() maintainGroupID: Number = 0;
  @Input() groupName: String = "";
  @Input() dispatchBizList: any = [];
  @Input() canOperateTopo: boolean = false;
  maintainGroupID: Number = 0;
  isVisible: Boolean = false;
  validateForm: FormGroup;
  versionList: Array<any> = [];
  isSync5Level: boolean = false; //是否支持同步五层数据
  inSync: boolean = false; //是否点击了同步
  inSyncLoading: boolean = false; //是否同步中
  difference: boolean = false; //是否存在差异
  isone: boolean = true; //是否是新增
  percent: any = 0; //同步进度
  resultStatus: string = ""; //同步结果
  // add\modify\del
  statusList: Array<any> = [
    { name: "新增", color: "#00A950" },
    { name: "删除", color: "#D81E06" },
    { name: "名称变更", color: "#0079FE" },
  ];
  statusColor: any = {
    add: { name: "新增", color: "#00A950" },
    del: { name: "删除", color: "#D81E06" },
    modify: { name: "名称变更", color: "#0079FE" },
  };
  onlyViewDiff: boolean = false; //仅查看差异
  nodeArr: any = {};
  nodes_left: any = [];
  nodes_right: any = [];
  //   userName: String = this.CmdbService.getUserName();

  ngOnInit() {
    let routeParams = this.route.snapshot.params;
    // this.maintainGroupID = +localStorage.getItem("maintainGroupID");
    this.maintainGroupID = +routeParams.id;
    this.validateForm = this.fb.group({
      version: [null, [Validators.required]],
      level: ["4", [Validators.required]],
    });
    if (this.isSyncTopoRoute()) {
      this.updateTopoPermissionByRoute();
      this.initSyncTopoRoute();
    }
    // this.submitForm();
  }
  ngOnChanges() {
    this.initSyncTopoRoute();
  }
  isSyncTopoRoute() {
    let url = this.route.snapshot["_routerState"].url;
    return url.indexOf("/main/sync-topo") !== -1;
  }
  initSyncTopoRoute() {
    if (this.isSyncTopoRoute()) {
      this.isVisible = true;
      if (this.maintainGroupID !== 0) {
        this.isArchSync5Level();
        this.getArchVersionList();
      }
    }
  }
  updateTopoPermissionByRoute() {
    this.CmdbService.getDataByFullUrl(
      "maintainGroupMember/getMaintainGroupByUser.do"
    ).subscribe((data) => {
      if (data.code !== "000000" || !data.data) {
        this.canOperateTopo = false;
        return;
      }
      const group = data.data.find(
        (res: any) => +res.maintainGroupID === +this.maintainGroupID
      );
      if (!group) {
        this.canOperateTopo = false;
        return;
      }
      this.canOperateTopo = this.isTruthy(group.canOperateTopo);
    });
  }
  isTruthy(value: any) {
    return value === true || value === "true" || value === 1 || value === "1";
  }
  save(): void {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    let add = "businessTopo/addArch4LevelTopo.do";
    let update = "businessTopo/updateArch4LevelTopo.do";
    let params: { [x: string]: number | any[]; bizId: any; level: number } = {
      bizId: this.maintainGroupID,
      level: this.validateForm.value.level,
      [this.isone ? "addlist" : "updatelist"]: this.nodeArr.children,
    };
    this.CmdbService.postDataByFullUrl(
      this.isone ? add : update,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        this.router.navigate(["/main/hostserver-main", this.maintainGroupID]);
      } else {
        toastr["error"](data.message);
      }
    });
  }
  // 是否支持同步五层数据
  isArchSync5Level() {
    this.CmdbService.getDataByFullUrl(
      `businessTopo/isArchSync5Level.do?bizId=${this.maintainGroupID}`
    ).subscribe((data) => {
      if (data.code == "000000") {
        let { isArch5level, isOne5Topo, is4LevelSync } = data.data;
        // 只有支持 5 层且当前未发生过 4 层同步、也不是单套 5 层拓扑时，才展示“同步完整5层数据”
        this.isSync5Level =
          isArch5level === "true" &&
          isOne5Topo !== "true" &&
          is4LevelSync !== "true";
      } else {
        toastr["error"](data.message);
      }
    });
  }
  // 获取选择版本
  getArchVersionList() {
    this.CmdbService.getDataByFullUrl(
      `businessTopo/getArchVersionList.do?bizId=${this.maintainGroupID}`
    ).subscribe((data) => {
      if (data.code == "000000") {
        this.versionList = data.data;
      } else {
        toastr["error"](data.message);
      }
    });
  }

  filterTree(nodes_right: Array<any>) {
    let arr = nodes_right
      .map((node) => {
        // 递归过滤子节点
        const filteredChildren: any = node.children
          ? this.filterTree(node.children)
          : []; // 如果当前节点type!== undefined 或者有子节点type!== undefined 的，则保留这个节点
        if (this.hasVisibleChange(node.changes) || filteredChildren.length > 0) {
          return { ...node, children: filteredChildren };
        } // 否则这个节点不保留
        return null;
      })
      .filter((node: object) => node !== null); // TypeScript 需要类型守卫来处理 null
    return arr;
  }
  hasVisibleChange(change: string) {
    return !!this.statusColor[change];
  }
  getNodeChangeColor(change: string) {
    return this.hasVisibleChange(change) ? this.statusColor[change].color : "";
  }
  // 仅展示差异
  diffChange(value: boolean): void {
    if (value == true) {
      this.nodes_right = [new NzTreeNode(this.filterTree([this.nodeArr])[0])];
    } else {
      this.nodes_right = [new NzTreeNode(this.nodeArr)];
    }
  }
  // 校验表单
  timer: any = null;
  submitForm(): void {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    for (const i in this.validateForm.controls) {
      this.validateForm.controls[i].markAsDirty();
      this.validateForm.controls[i].updateValueAndValidity();
    }
    if (this.validateForm.valid) {
      this.inSync = true;
      this.inSyncLoading = true;

      this.timer = setInterval(
        () => {
          if (this.percent >= 98) {
            clearInterval(this.timer);
          }
          this.percent = this.percent + 1;
        },
        this.percent >= 89 ? 500 : 100
      );
      this.sync();
    }
  }
  // 采集列表
  getTopo4LevelBaetsList: any = {};
  // 告警列表
  getTopo4LevelAlarmList: any = {};
  getBaetsList(type: any) {
    let url = `businessTopo/${type}.do?bizId=${this.maintainGroupID}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        data.data.forEach((element: { id: string | number; items: any }) => {
          this[type][element.id] = element.items;
        });
      } else {
        toastr["error"](data.message);
      }
    });
  }
  // 同步
  syncMsg: string = "";
  getSyncWarning(message: string) {
    return message && message !== "Nodifference" && message !== "ok"
      ? `以下IP在CMDB中不在该维护组下，已跳过，仅同步两边都有的IP\n ${message}`
      : "";
  }
  sync() {
    if (!this.checkTopoOperationPermission()) {
      return;
    }
    this.syncMsg = "";
    this.resultStatus = "info";
    //     http://localhost:8080/webserver/businessTopo/getArch4LevelTopoList.do?bizI
    // d=59&systemId=1428908551835S0NXP&versionId=c3dfb455-5973-a65c-c67
    // c-b027022d5254&level=4

    this.CmdbService.getDataByFullUrl(
      `businessTopo/getArch4LevelTopoList.do?bizId=${this.maintainGroupID}&systemId=${this.validateForm.value.version.SYSTEMID}&versionId=${this.validateForm.value.version.TOPOVERSIONID}&level=${this.validateForm.value.level}`
    ).subscribe((data) => {
      this.percent = 100;
      clearInterval(this.timer);
      this.inSyncLoading = false;
      if (data.code == "000000") {
        this.syncMsg = this.getSyncWarning(data.message);
        if (data.data === null) {
          this.resultStatus = "success";
          if (data.message === "Nodifference") {
            this.syncMsg = "当前拓扑结构与统一架构版本拓扑结构无差异!";
          }
        } else {
          this.resultStatus = "warning";
          this.difference = data.data[0].isdifference;
          this.isone = data.data[0].isone;
          this.onlyViewDiff = false;
          if (this.difference) {
            this.getBaetsList("getTopo4LevelBaetsList");
            this.getBaetsList("getTopo4LevelAlarmList");
          }
          this.nodeArr = {
            title: this.groupName,
            key: this.maintainGroupID,
            children: this.dealTree(data.data),
          };
          this.nodes_left = [new NzTreeNode(this.dispatchBizList)];
          this.nodes_right = [new NzTreeNode(this.nodeArr)];
          // new NzTreeNode(this.nodeArr)
        }
      } else if (data.code === "000001") {
        this.resultStatus = "error";
        if (data.message === "NoMaintainGroupAndIP") {
          this.syncMsg = "所属维护组主机IP信息为空，请检查！";
        } else {
          this.syncMsg = `以下IP在CMDB中不在该维护组下\n ${data.message}`;
        }
        // toastr["error"](data.message);
      } else if (data.code === "000002") {
        this.resultStatus = "error";
        this.syncMsg = data.message;
      } else {
        this.resultStatus = "";
        toastr["error"](data.message);
      }
    });
  }
  dealTree(list: any) {
    return list.map(
      (res: {
        vertexid: any;
        systemid: any;
        moduleid: any;
        componentid: any;
        name: any;
        id: any;
        items: string | any[];
      }) => {
        return {
          ...res,
          title: res.name,
          key: res.componentid || res.moduleid || res.vertexid || res.systemid,
          children: this.dealTree(res.items || []),
          items: this.dealTree(res.items || []),
          isLeaf: !res.items || res.items.length === 0,
        };
      }
    );
  }

  handleOk(): void {
    this.save();
  }
  checkTopoOperationPermission() {
    if (this.canOperateTopo) {
      return true;
    }
   toastr["warning"]("自定义授权人员仅允许查看资源，不能执行拓扑操作");
    return false;
  }
  goBack() {
    this.router.navigate(["/main/hostserver-main", this.maintainGroupID]);
  }
  handleCancel(): void {
    if (this.resultStatus !== "warning") {
      this.goBack();
    } else if (!this.canOperateTopo) {
      this.goBack();
    } else {
      this.CmdbService.getDataByFullUrl(
        `businessTopo/setArchSyncStatus.do?bizId=${this.maintainGroupID}&level=${this.validateForm.value.level}`
      ).subscribe((data) => {
        if (data.code === "000000" && !data.data) {
          this.goBack();
        } else {
          toastr["error"](data.message);
        }
      });
    }
  }
}
