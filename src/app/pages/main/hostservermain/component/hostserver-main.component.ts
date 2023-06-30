import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Observable } from "rxjs/Observable";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { NzFormatEmitEvent, NzTreeNode } from "ng-zorro-antd";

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
export class HostserverMainComponent implements OnInit {
  constructor(
    private CmdbService: CmdbService,
    private fb: FormBuilder,
    private route: ActivatedRoute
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
  checkedKeys: Array<any> = [];
  selectedKeys: Array<any> = [];
  nodes: any = [];

  topoList: any = {};

  dispatchBizList: any = []; // 业务组件信息
  unDispatchList: any = [];
  treeLoading: boolean = false;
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
    this.route.queryParams.subscribe((item: any) => {
      this.getMaintainGroupByUser(+item.maintainGroupID);
    });
    // 获取模块或组件的type列表
    this.getTypeList("cluster");
    this.getTypeList("component");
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
          this.isServerMaintainGroup = false;
          this.maintaingrouplist.forEach((item) => {
            if (item.maintainGroupID === this.maintainGroupID)
              this.groupName = item.groupName;

            this.isServerMaintainGroup = item.groupName === "服务器维护组";
          });
          this.getBusinessTopoBySystemID();
        }
      }
    });
  }
  isServerMaintainGroup: Boolean = false;

  /**
   * 切换维护组
   */
  maintainGroupChange() {
    const currentgroup =
      this.maintaingrouplist.find((ele) => {
        return ele.maintainGroupID === this.maintainGroupID;
      }) || {};
    this.isServerMaintainGroup = currentgroup.groupName === "服务器维护组";
    this.nodeInfo = {};
    this.groupName = currentgroup.groupName;
    this.keyword = "";
    this.getBusinessTopoBySystemID();
  }
  nzSelectedIndexChange(index: number) {
    this.nzSelectedIndex = index;
  }
  /**
   * 获取当前系统的拓扑树结构
   */
  getBusinessTopoBySystemID(isClearNodeInfo?: boolean) {
    this.treeLoading = true;
    if (isClearNodeInfo) this.nodeInfo = {};
    let url = `businessTopo/getBusinessTopoBySystemID.do?bizId=${this.maintainGroupID}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.dealTeeList(data.data);
        this.isServerMaintainGroup
          ? this.getInstanceListByGroupID(82, true)
          : this.getInstanceListByGroupID(83, true);
        // this.isServerMaintainGroup ? this.getInstanceListByGroupID(82) : this.getInstanceListByGroupID(83);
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
        {
          title: "未分派",
          id: "",
          objType: "component",
          number: 0,
          key: UUID.UUID(),
          parent: {
            title: "未分派模块",
            id: "",
            objType: "cluster",
            parent: {
              title: this.groupName,
              id: this.maintainGroupID,
              objType: "biz",
            },
          },
          isLeaf: true,
        },
      ],
      parent: {
        title: this.groupName,
        id: this.maintainGroupID,
        objType: "biz",
      },
    };
    this.unDispatchList = JSON.parse(JSON.stringify(this.topoList));
    this.unDispatchList["children"].push(undispatch);
    this.expandKeys = [this.topoList.key];
    this.topoList["children"] = data.map((cluster) => {
      const componentList = cluster.componentAndCountHostList.map(
        (component: any) => {
          return {
            title: component.name,
            id: component.id,
            objType: "component",
            number: component.hostNum,
            key: UUID.UUID(),
            type: component.type,
            description: component.description,
            selected: this.nodeInfo["id"] === component.id,
            parent: {
              title: cluster.name,
              id: cluster.id,
              objType: "cluster",
              parent: {
                title: this.groupName,
                id: this.maintainGroupID,
                objType: "biz",
              },
            },
            isLeaf: true,
          };
        }
      );
      return {
        title: cluster.name,
        id: cluster.id,
        objType: "cluster",
        number: cluster.hostNum,
        key: UUID.UUID(),
        children: componentList,
        type: cluster.type,
        description: cluster.description,
        selected: this.nodeInfo["id"] === cluster.id,
        parent: {
          title: this.groupName,
          id: this.maintainGroupID,
          objType: "biz",
        },
        isLeaf: componentList.length === 0,
      };
    });
    this.nodes = [new NzTreeNode(this.topoList)];
    let expandkey = "";
    this.nodes[0]["children"].forEach((cluster: any) => {
      if (this.nodeInfo["id"] === cluster.origin.id) {
        expandkey = cluster.parentNode.key;
        this.nodeInfo = cluster.origin;
      }
      cluster.children.forEach((component: any) => {
        if (this.nodeInfo["id"] === component.origin.id) {
          expandkey = component.parentNode.key;
          this.nodeInfo = component.origin;
        }
      });
    });
    this.dispatchBizList = JSON.parse(JSON.stringify(this.topoList));
    // 添加未分派模块和未分派组件信息
    this.topoList["children"].unshift(undispatch);
    if (this.nodeInfo["id"]) {
      this.expandKeys.push(expandkey);
    } else {
      this.nodeInfo = this.topoList;
    }
  }
  /**
   * 查询未分派的主机数
   */
  getInstanceListByGroupID(moduleID: number, isBiz?: boolean) {
    let url = "";
    if (moduleID === 83) {
      url =
        `maintainGroup/getInstanceListByGroupID2.do?moduleID=${moduleID}` +
        `&maintainGroupID=${this.maintainGroupID}&pageSize=10000&pageNum=1&order=&orderBy=` +
        `&keyword=&advancedSearch={}` +
        `&status=&isVirtual=&depEnvironment=`;
    } else {
      url =
        `maintainGroup/getInstanceListByGroupID2.do?moduleID=${moduleID}` +
        `&maintainGroupID=${this.maintainGroupID}&pageSize=20000&pageNum=1&order=&orderBy=` +
        `&keyword=&advancedSearch={}`;
    }
    if (isBiz) this.getInstanceListByGroupID(moduleID);
    if (isBiz) this.getMaintainMember(this.nodeInfo);

    if (!isBiz) url = url + `&clusterId=`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        if (isBiz) {
          this.topoList.number = data.data.resultCount;
        } else {
          this.topoList.children[0].number = data.data.resultCount;
          this.topoList.children[0].children[0].number = data.data.resultCount;
        }
        this.nodes = [new NzTreeNode(this.topoList)];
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
    this.nodeInfo = event.node.origin;
    if (event.node.origin.objType === "biz") {
      this.getMaintainMember(event.node.origin);
    } else {
    }
  }
  getMaintainMember(nodeinfo: object): void {
    console.log(this.nodeInfo);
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
  }
  /**
   * 同步
   * @param node
   */
  syncTopo(node: any) {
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
        toastr["error"](data.message);
      }
    });
  }

  // 编辑节点
  editNode(nodeInfo: any) {
    this.isEdit = true;
    if (nodeInfo.objType === "cluster") {
      this.title = "编辑模块";
      this.validateForm.patchValue({
        name: nodeInfo.title,
        type: nodeInfo.type,
        description: nodeInfo.description,
      });
    } else {
      this.title = "编辑组件";
      this.validateForm.patchValue({
        name: nodeInfo.title,
        type: nodeInfo.type,
        description: nodeInfo.description,
      });
    }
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
    node.isShow = isShow;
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
    if (this.isEdit) {
      this.nodeInfo["objType"] === "cluster"
        ? this.updateCluster()
        : this.updateComponent();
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
      clusterId: this.nodeInfo["parent"]["id"],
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
