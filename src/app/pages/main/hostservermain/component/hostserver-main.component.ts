import { Component, OnInit } from "@angular/core";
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
  constructor(private CmdbService: CmdbService, private fb: FormBuilder) {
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
  expandKeys = ["1001", "10001"];
  checkedKeys = ["100011", "1002"];
  selectedKeys = ["10001", "100011"];
  nodes: any = [];

  topoList: any = {};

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
    this.getMaintainGroupByUser();
    // 获取模块或组件的type列表
    this.getTypeList("cluster");
    this.getTypeList("component");
  }
  /**
   * 获取当前用户的维护组
   */
  getMaintainGroupByUser() {
    let url = "maintainGroupMember/getMaintainGroupByUser.do";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        if (!data.data || data.data.length === 0) {
          let userName = this.CmdbService.getUserName();
          toastr["warning"](
            `${userName}名下在CMDB中未找到任何维护组，如需维护主机服务器信息，请联系CMDB管理员创建维护组`
          );
        }
        this.maintaingrouplist = data.data;
        if (data.data.length > 0) {
          this.maintainGroupID = data.data[0].maintainGroupID;
          this.groupName = data.data[0].groupName;
          // data.data[0].groupName === '服务器维护组' ? this.getInstanceListByGroupID(82) : this.getInstanceListByGroupID(83, true)
          this.getBusinessTopoBySystemID();
        }
      }
    });
  }

  /**
   * 切换维护组
   */
  maintainGroupChange() {
    const currentgroup =
      this.maintaingrouplist.find((ele) => {
        return ele.maintainGroupID === this.maintainGroupID;
      }) || {};
    this.groupName = currentgroup.groupName;
    this.getBusinessTopoBySystemID();
  }
  nzSelectedIndexChange(index: number) {
    this.nzSelectedIndex = index;
  }
  /**
   * 获取当前系统的拓扑树结构
   */
  getBusinessTopoBySystemID() {
    let url = `businessTopo/getBusinessTopoBySystemID.do?bizId=${this.maintainGroupID}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        this.dealTeeList(data.data);
      }
    });
  }
  /**
   * 处理树状节点相关数据
   */
  allTotalNumber : number= 0
  otherTotalNumber: number = 0
  dealTeeList(data: Array<any>) {
    this.topoList = {
      title: this.groupName,
      id: this.maintainGroupID,
      type: "biz",
      number: 0,
      key: UUID.UUID(),
      children: [],
    };
    this.expandKeys = [this.topoList.key];
    this.otherTotalNumber = 0
    this.topoList["children"] = data.map((cluster) => {
      const componentList = cluster.componentAndCountHostList.map(
        (component: any) => {
          return {
            title: component.componentName,
            id: component.componentId,
            type: "component",
            number: component.hostNum,
            key: UUID.UUID(),
          };
        }
      );
      this.otherTotalNumber = cluster.hostNum + this.otherTotalNumber
      return {
        title: cluster.clusterName,
        id: cluster.clusterId,
        type: "cluster",
        number: cluster.hostNum,
        key: UUID.UUID(),
        children: componentList,
      };
    });
    // 添加未分派模块和未分派组件信息
    this.topoList["children"].unshift({
      title: "未分派模块",
      id: "",
      type: "cluster",
      number: 0,
      key: UUID.UUID(),
      children: [
        {
          title: "未分派",
          id: "",
          type: "component",
          number: 0,
          key: UUID.UUID(),
        },
      ],
    });
    this.nodes = [new NzTreeNode(this.topoList)];
    this.nodeInfo = this.topoList;
  }
  /**
   * 选中当前节点
   * @param event
   */
  mouseAction(event: NzFormatEmitEvent): void {
    this.nodeInfo = event.node.origin;
  }
  /**
   * 新建节点
   * @param node
   */
  wait: any;
  layerIndex: number = -1;
  title: string = "";
  addNode(node: any) {
    if (node.origin.type === "biz") {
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
    this.showLayerRemove();
  }
  // 弹窗
  showLayerRemove() {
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
          layer.close(that.wait);
        },
      });
    }, 500);
  }
  /**
   * topo树关键词查询
   */
  onSearchNode() {}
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
  getTypeList(type: string) {
    let url = `businessTopo/getTypeList.do?type=${type}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        type === "cluster"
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
    layer.close(this.layerIndex);
    $event.preventDefault();
    this.validateForm.reset();
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsPristine();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  }
  // 新建表单
  submitForm = ($event: any) => {
    $event.preventDefault();
    this.currentAddNode['type'] === 'biz' ? this.addCluster() : this.addComponent()
    for (const key in this.validateForm.controls) {
      this.validateForm.controls[key].markAsDirty();
      this.validateForm.controls[key].updateValueAndValidity();
    }
  };
  /**
   * 新建模块/组件
   */
  addCluster() {
    const {value} = this.validateForm
    let url = `businessTopo/addCluster.do?bizId=${this.maintainGroupID}&name=${value.name}&type=${value.type}&description=${value.description}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(this.layerIndex);
        this.getBusinessTopoBySystemID()
      }
    });
  }
  addComponent() {
    const {value} = this.validateForm
    let url = `businessTopo/addComponent.do?bizId=${this.maintainGroupID}&clusterId=${this.currentAddNode['id']}&name=${value.name}&type=${value.type}&description=${value.description}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        layer.close(this.layerIndex);
        this.getBusinessTopoBySystemID()
      }
    });
  }
}
