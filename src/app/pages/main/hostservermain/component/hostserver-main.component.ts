import { Component, OnInit } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { NzFormatEmitEvent, NzTreeNode } from "ng-zorro-antd";

registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

import { clusterRes } from "./data";
@Component({
  selector: "hostserver-main",
  templateUrl: "./../view/hostserver-main.component.html",
  styleUrls: ["./base-style.css", "./style.css"],
})
export class HostserverMainComponent implements OnInit {
  constructor(private CmdbService: CmdbService) {}
  maintaingrouplist: Array<any> = [];
  maintainGroupID: number = 0;
  groupName: string = "";
  nzSelectedIndex: number = 0;
  nodeInfo: Object = {};

  keyword: string = "";
  expandKeys = ["1001", "10001"];
  checkedKeys = ["100011", "1002"];
  selectedKeys = ["10001", "100011"];
  nodes = [
    new NzTreeNode({
      title: "root1",
      key: "1001",
      children: [
        {
          title: "child1",
          key: "10001",
          children: [
            {
              title: "child1.1",
              key: "100011",
              children: [],
            },
            {
              title: "child1.2",
              key: "100012",
              children: [
                {
                  title: "grandchild1.2.1",
                  key: "1000121",
                  isLeaf: true,
                  disabled: true,
                },
                {
                  title: "grandchild1.2.2",
                  key: "1000122",
                  isLeaf: true,
                },
              ],
            },
          ],
        },
      ],
    }),
    new NzTreeNode({
      title: "root2",
      key: "1002",
      children: [
        {
          title: "child2.1",
          key: "10021",
          children: [],
          disableCheckbox: true,
        },
        {
          title: "child2.2",
          key: "10022",
          children: [
            {
              title: "grandchild2.2.1",
              key: "100221",
              isLeaf: true,
            },
          ],
        },
      ],
    }),
  ];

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
          this.dealTeeList(clusterRes.data);
        }
      }
    });
  }

  /**
   * 切换维护组
   */
  maintainGroupChange() {}
  nzSelectedIndexChange(index: number) {
    this.nzSelectedIndex = index;
  }
  /**
   * 处理树状节点相关数据
   */
  dealTeeList(data: Array<any>) {
    this.topoList = {
      title: this.groupName,
      id: this.maintainGroupID,
      type: "biz",
      children: [],
    };
    this.topoList['children'] = data.map(cluster => {
      const componentList = cluster.componentList.map((component: any) =>{
        return {
          title: component.componentName,
          id: component.componentId,
          type: "component",
        }
      })
      return {
        title: cluster.clusterName,
        id: cluster.clusterId,
        type: "cluster",
        children: componentList,
      }
    })
    this.nodes = [new NzTreeNode(this.topoList)]
  }
  /**
   * 选中当前节点
   * @param name
   * @param event
   */
  mouseAction(name: string, event: NzFormatEmitEvent): void {
    console.log(name, event);
    this.nodeInfo = event.node;
  }
  /**
   * 新建节点
   * @param node
   */
  addNode(node: object) {
    console.log(node);
  }
  /**
   * topo树关键词查询
   */
  onSearchNode() {}
}
