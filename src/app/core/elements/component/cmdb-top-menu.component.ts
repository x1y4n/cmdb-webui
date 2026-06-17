import {
  Component,
  OnInit,
  OnChanges,
  Input,
  EventEmitter,
  Output,
  Renderer,
  ComponentFactoryResolver,
} from "@angular/core";
import {
  Route,
  ActivatedRoute,
  Router,
  NavigationStart,
} from "@angular/router";
import { CmdbService } from "../../service/cmdb-service.service";

declare var config: any;
import { Observable } from "rxjs/Observable";
import { NzTreeNode } from "ng-zorro-antd";
import { UUID } from "angular2-uuid";


declare var cookie: any;
declare var Base64: any;
declare var md5: any;
declare var $: any;
declare let toastr: any;
declare let swal: any;

@Component({
  selector: "cmdb-top-menu",
  templateUrl: "./../view/cmdb-top-menu.component.html",
  styleUrls: ["./style.css"],
})
export class CmdbTopMenuComponent implements OnInit {
  userImg: string;
  userName: string;
  userPassword: string;
  userTrueName: string;
  userID: string;
  hireID: string;

  webSocket: WebSocket;

  oldpassword: string = "";
  newpassword: string = "";
  new2password: string = "";
  error: string = "";

  //收缩flag 1显示 2收缩
  flag: number = 1;

  // bar收缩
  barFlag: boolean = true;

  barWidth: string = "90%";

  shareModal: any;

  //上传完后发送标记给父刷新table
  @Output()
  uploadFlag: EventEmitter<any> = new EventEmitter<any>();

  @Output()
  anyPcSelect: EventEmitter<any> = new EventEmitter<any>();

  @Output()
  anyHostSelect: EventEmitter<any> = new EventEmitter<any>();

  //pc待认领
  pcDatas: Array<any> = [];

  //host待认领
  hostDatas: Array<any> = [];

  //切换tab页面
  show: number = 2; //初始化为ci页面

  showChangeLabelDiv: number;

  //pc全选
  allPcCheck: boolean = false;

  //Host全选
  allHostCheck: boolean = false;

  isOpenAppSys: boolean = false;

  //选中的认领id
  selmtID: Array<any> = [];

  //所选维护组id
  selMainID: string = "";

  //所属维护组为多个时
  mainMGroup: Array<any> = [];
  searchMGroup: Array<any> = [];

  currentUrl: String = "";
  // 全局搜索关键字
  // keywords: string = "";
  // moduletype: string = "全部分类";
  // moduletypelist: Array<any> = [{ moduleName: "全部分类" }];

  maintainKey: string = "";
  searchBoxWidth: string;
  url: string = "/loginCount/";

  currentSite: string = this.CmdbService.currentSite;
  // 认领移交部分
  total: number = 0;
  _allChecked = false;
  _dataSet: any = [];
  _indeterminate = false;
  listOfDisplayData: Array<any> = [];
  _pageIndex: number = 1;
  _pagesize: number = 10;
  loadingData = false;
  displayData: Array<any> = [];
  selectedPerson: any = "";
  selectedGroup: any = "";

  // 消息订阅部分
  newVisible = false;
  total2: number;
  listOfDisplayData2: any = [];
  loadingData2 = false;
  displayData2: any = [];
  _allChecked2 = false;
  _indeterminate2 = false;
  _dataSet2: any = [];

  // 移交待确认
  transferedLoading: Boolean = false;
  transferedListData: Array<any> = [];
  transferedListDataAll: Array<any> = [];
  transferedAllChecked = false;
  transferedIndeterminate = false;
  transferedPagesize: number = 10;
  transferedPageIndex: number = 1;
  selectedTransferedDatas: Array<any> = [];
  total1: number = 0;
  statusSelect: Array<any> = [];
  filtersOfStatus: Array<any> = [];
  filterDropdownVisible: Boolean = false;

  // 认领移交部分
  claim: Record<string, any> = {
    maintainGroupID: "",
    appSystemID: "",
    topoSys: [],
    instanceID: "",
    maintainGroupList: [],
    systemList: [],
    searchValue: "",
    allNodes: [],
    selectedList: [],
    selectedNode: {},
    groupArr:[]
  }

  claimSubmitting: boolean = false;
  claimSubmitAction: string = "";
  claimSubmitTip: string = "";
  // 是否保留原有拓扑
  keepOriginalTopology: boolean = false;



  totalAll = 0; //铃铛总数
  total1All = 0; //铃铛总数
  constructor(
    private router: Router,
    private CmdbService: CmdbService,
    private route: ActivatedRoute,
    private renderer: Renderer
  ) {}

  ngOnInit() {
    this.init();
    // 获取url参数 todoFlag  tab 判断是否需要打开移交待确认弹框
    let hashObj = new cookie().getCookieValue("hashObj");
    hashObj = hashObj ? JSON.parse(hashObj) : "";
    if (hashObj && hashObj["todoFlag"]) {
      // 跳转至移交待确认tab页
      if (hashObj["tab"] === "confirmTransfer") this.selectModalType = 1;
      // 自动弹出小铃铛弹框
      this.showModal();
      // 阻止路由跳转再次弹出小铃铛弹框
      new cookie().deleteCookie("hashObj", "/");
    }
  }

  // 初始化操作
  init() {
    this.currentUrl = this.route.snapshot["_routerState"].url;
    // this.route.queryParams.subscribe((item: any) => {
    // this.keywords = item.keywords || "";
    // this.moduletype = item.moduletype || "全部分类";
    // });
    // if (localStorage.getItem("allmodule")) {
    //   this.moduletypelist = JSON.parse(localStorage.getItem("allmodule"));
    // } else {
    //   this.getAllModule();
    // }

    this.getTable();
    this.transferNotConfirm();
    // this.getPcTable()
    // this.getHostTable()
    this.ready();

    toastr.options = {
      closeButton: true,
      debug: true,
      positionClass: "toast-bottom-right",
      onclick: null,
      showDuration: "1000",
      hideDuration: "1000",
      timeOut: "5000",
      extendedTimeOut: "1000",
      showEasing: "swing",
      hideEasing: "linear",
      showMethod: "fadeIn",
      hideMethod: "fadeOut",
    };

    this.userName = this.CmdbService.getUserName(); //loginname
    this.userPassword = this.CmdbService.getUserPassword();
    this.userImg = config.webServer + this.CmdbService.getUserImg();
    this.userTrueName = this.CmdbService.getUserTrueName(); //username
    this.userID = this.CmdbService.getUserID();
    this.hireID = this.CmdbService.getHireId();
    this.CmdbService.getSize().subscribe((size) => {
      this.flag == 1 ? (this.flag = 2) : (this.flag = 1);
    });

    this.CmdbService.getUser().subscribe((user) => {
      this.userName = this.CmdbService.getUserName();
      this.userImg = config.webServer + this.CmdbService.getUserImg();
    });

    this.getSearchBoxWidth();

    // this.CmdbService.createObservableSocket(config.webSocketServer+this.url+this.userName)
    // .subscribe(
    //   data => console.log(data),
    //   err => console.log(err),
    //   () => console.log("流已经结束")
    // );

    // if (this.webSocket) {
    //   console.log("已经建立连接");
    //   return;
    // } else {
    //   this.webSocket = new WebSocket(
    //     config.webSocketServer + this.url + this.userID
    //   );
    // }
    // this.webSocket.onopen = function () {
    //   console.log("打开连接");
    // };
    // this.webSocket.onclose = function () {
    //   console.log("关闭连接");
    // };
  }

  //认领覆写组件
  overrideClaimComponent(confirm: Boolean, type: string, onlyChangeOwner?: boolean) {
    if (this.claimSubmitting) {
      return;
    }
    this.claimSubmitting = true;
    this.claimSubmitAction = type === "syncToBkCmdb" ? "sync" : "claim";
    this.claimSubmitTip =
      this.claimSubmitAction === "sync"
        ? "正在认领并同步到蓝鲸，请稍候..."
        : "正在认领机器，请稍候...";
    let url = `warehouse/setMaintainGroup2.do`;
    let params = {
     instanceID: this.selectedList.map((item:any) => {
      return item.InstanceID || item.instanceID
     }).join(","),
     selectComponentIds: this.claim.selectedList.map((item:any) => {
      return item.id
     }),
     maintainGroupID: this.claim.maintainGroupID,
     appSystemID: this.claim.appSystemID,
    };

    if(this.selectModalType === 1) {
      url = `warehouse/handleTransferHost2.do`;
      params["confirm"] = "true"
    }
    if (type && type == "syncToBkCmdb") {
      params["syncToBkCmdb"] = true;
    }
    // 保留原有拓扑
    if (onlyChangeOwner) {
      params["onlyChangeOwner"] = true;
    }
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe(
      (data) => {
        if (data["code"] == "000000") {
          if (confirm) {
            swal("认领成功", "", "success");
            this.closeNoticeAfterSuccess();
          } else {
            swal("拒绝成功", "", "success");
          }
          this.getTable();
          this.transferNotConfirm();
          this.isResetVisible1 = false;
          this.resetClaimSubmitState();
        } else {
          swal("认领失败", data.message, "error");
          this.resetClaimSubmitState();
        }
      },
      () => {
        swal("认领失败", "请求超时或网络异常，请稍后重试", "error");
        this.resetClaimSubmitState();
      }
    );
  }

  resetClaimSubmitState() {
    this.claimSubmitting = false;
    this.claimSubmitAction = "";
    this.claimSubmitTip = "";
  }

  groupAndCount(arr:any[], field:string) {
    // 参数校验
    if (!Array.isArray(arr)) {
      console.warn('第一个参数必须是数组');
      return {};
    }
    if (typeof field !== 'string' || field.trim() === '') {
      console.warn('第二个参数必须是有效的字段名字符串');
      return {};
    }
    // 分组统计逻辑
    return arr.reduce((result, item) => {
      // 获取当前元素的字段值
      const fieldValue = item[field];
      // 根据配置过滤不需要统计的情况
      if ( (fieldValue === null || fieldValue === undefined)) {
        return result;
      }
      if ( fieldValue === '') {
        return result;
      }
      // 处理字段值为对象的情况（转为字符串避免键冲突）
      const key = typeof fieldValue === 'object' && fieldValue !== null
        ? JSON.stringify(fieldValue)
        : fieldValue;
      // 统计数量
      result[key] = (result[key] || 0) + 1;
      return result;
    }, {});
  }

  getMaintainGroupAndTopo() {
    console.log('this.selectedList',this.selectedList)
    this.claim = {
      maintainGroupID: "",
      appSystemID: "",
      topoSys: [],
      instanceID: "",
      maintainGroupList: [],
      systemList: [],
      searchValue: "",
      allNodes: [],
      selectedList: [],
      selectedNode: {},
      groupArr:[]
    }
    let groupObj = this.groupAndCount(this.selectedList, this.selectModalType === 1?"type":"设备类型")
    for(let key in groupObj){
      this.claim.groupArr.push({
        label: key,
        count: groupObj[key]
      })
    }
    let InstanceID = this.selectedList.map((item:any) => {
      return item.InstanceID || item.instanceID
    }).join(",")

    let url = 'maintainGroupMember/getMaintainGroupAndTopo.do'
    if(this.selectModalType === 1) {
      url += '?instanceID='+InstanceID
    }
    this.CmdbService.getHttpData(url).subscribe((data) => {
      if (data["code"] == "000000") {
        this.claim.maintainGroupList = data["data"]
      } else {
        this.claim.maintainGroupList = []
      }
    });
  }

  changeMaintainGroupID(val: any) {
    let curMaintainGroup = this.claim.maintainGroupList.find((item:any) => {
      return item.maintainGroupID == val
    })
    if(!curMaintainGroup) return
    if(curMaintainGroup.systemList && curMaintainGroup.systemList.length !== 0) {
      this.claim.appSystemID = curMaintainGroup.systemList[0].ID + ''
      this.claim.systemList = curMaintainGroup.systemList || []
      console.log('appSystemID', this.claim.appSystemID)
    }
    curMaintainGroup.topoList.unshift({
      label: "未分派模块",
      id: "",
      type: "模块",
      number: 0,
      key: UUID.UUID(),
      children: [{
              label: "未分派",
              id: "",
              type: "组件",
              number: 0,
              key: UUID.UUID(),
              isLeaf: true,
      }],
    })
    this.claim.allNodes = [new NzTreeNode({title: curMaintainGroup.groupName, key: curMaintainGroup.maintainGroupID, children: this.deepChildren(curMaintainGroup.topoList)})]
    this.claim.topoSys = curMaintainGroup.selectComponentIds;
    this.getCheckedKey(this.claim.allNodes, this.claim.topoSys);
  }

  deepChildren(arr: any){
    return arr.map((item: any) => {
      return {
        ...item,
        title: item.label,
        key: item.id,
        isLeaf: item.children&&item.children.length ? false : true,
        children: this.deepChildren(item.children || [])
      }
    })

  }

  checkboxChange(node: any, $event: any) {
    let origin = node.origin;
    // 如果当前已选择列表中有未分派 || 选择了未分派 清除当前所选
    if (
      (this.claim.selectedList.length && this.claim.selectedList[0].id === "") ||
      (origin.id === "" && $event)
    ) {
      this.removeAllSelect();
      origin.checked = $event;
    }

    this.changeCheckbox(node);
  }

  //移除当前组件信息
  removeSelect(row: any) {
    this.claim.selectedList = this.claim.selectedList.filter((el: any) => {
      return el.key !== row.key;
    });
    this.clearSelectedNodes();
  }
  //移除所有已选中组件
  removeAllSelect() {
    this.claim.selectedList = [];
    this.claim.selectedNode = {};
    this.clearSelectedNodes();
  }
  //清除左侧树节点选中数据
  clearSelectedNodes() {
    this.getCheckedKey(this.claim.allNodes, [], true);
  }

  changeCheckbox(node: any) {
    let origin = node.origin;
    if (node.parentNode.parentNode.parentNode) {
      // 四层
      this.claim.selectedNode[origin.key] = {
        ...origin,
        parentTitle: `${node.parentNode.parentNode.parentNode.title}/${node.parentNode.parentNode.title}/${node.parentNode.title}`,
      };
    } else {
      // 三层
      this.claim.selectedNode[origin.key] = {
        ...origin,
        parentTitle: `${node.parentNode.parentNode.title}/${node.parentNode.title}`,
      };
    }

    this.claim.selectedList = [];
    Object.keys(this.claim.selectedNode).forEach((el) => {
      if (this.claim.selectedNode[el].checked) {
        this.claim.selectedList.push(this.claim.selectedNode[el]);
      }
    });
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
          res.origin.checked = this.claim.selectedList.some((ele: any) => {
            return ele.key === res.key;
          });
        } else {
          // 默认带出所属拓扑 未分派需要单独校验
          console.log('res',res)
          console.log('topoSys',topoSys)
          if ( (topoSys.length && topoSys.includes(res.origin.id)) || (!topoSys.length && res.title === "未分派")) {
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

  // 获取hash值参数
  getHashParameters() {
    let hashValue = (window.location.hash || "").split("?")[1];
    if (hashValue) {
      var arr = hashValue.split("&");
      var params = {};
      for (var i = 0; i < arr.length; i++) {
        var data = arr[i].split("=");
        if (data.length === 2) {
          params[data[0]] = data[1];
        }
      }
      return params;
    } else {
      return null;
    }
  }

  // 全局搜索search-bar
  slideSearch() {
    this.barWidth = this.barFlag ? "0px" : "90%";
    setTimeout(() => {
      this.barFlag = !this.barFlag;
    }, 100);
  }

  getSearchBoxWidth() {
    let _this = this;
    this.searchBoxWidth = document.body.offsetWidth - 850 + "px";
    window.addEventListener("resize", function () {
      if (document.body) {
        let screenWidth = document.body.offsetWidth;
        _this.searchBoxWidth = screenWidth - 850 + "px";
      }
    });
  }

  // class
  chooesClass() {
    if (this.barFlag) {
      return "global-search";
    } else {
      return "no-search";
    }
  }
  // getAllModule() {
  //   const that = this;
  //   let url = "module/getModules.do";
  //   this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
  //     if (data["code"] == "000000") {
  //       that.moduletypelist = that.moduletypelist
  //         .concat(data["data"])
  //         .filter((item) => {
  //           return (
  //             item.moduleName != "IP" &&
  //             item.moduleName != "云服务器" &&
  //             item.moduleName != "云资源池" &&
  //             item.moduleName != "云集群"
  //           );
  //         });
  //       localStorage.setItem("allmodule", JSON.stringify(this.moduletypelist));
  //     } else {
  //       that.moduletypelist = [{ moduleName: "全部分类" }];
  //     }
  //   });
  // }
  getTable() {
    const that = this;
    let url = "warehouse/oneShouldClaim.do?";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        let datas = data["data"];
        this._pageIndex = 1;
        let arr: any[] = [];
        Object.keys(datas).forEach((res) => {
          let list = datas[res]["resultSet"];
          if (list.length) {
            arr = [...arr, ...list];
          }
        });

        that.totalAll = arr.length;
        that.total = arr.length;
        that._dataSet = arr;
        that.listOfDisplayData = arr;
        this.displayData = this.listOfDisplayData.slice(
          this._pagesize * (this._pageIndex - 1),
          this._pagesize * this._pageIndex
        );
        that.loadingData = false;
        that._allChecked = false;
        that._indeterminate = false;
      } else {
      }
    });
  }
  getFilterSource() {
    let url = `warehouse/transferNotConfirm.do?hid=${this.CmdbService.getHireId()}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      this.filtersOfStatus = [];
      if (data["code"] == "000000") {
        data.data.hosts.forEach((item: any) => {
          if (
            this.filtersOfStatus.findIndex((ele) => {
              return ele.value === item.committer;
            }) === -1
          ) {
            this.filtersOfStatus.push({
              text: `${item.committer}移交`,
              value: item.committer,
              byDefault: false,
            });
          }
        });
      }
    });
  }
  transferNotConfirm() {
    this.filtersOfStatus = [];
    this.transferedLoading = true;
    let url = `warehouse/transferNotConfirm.do?hid=${this.CmdbService.getHireId()}`;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      this.transferedLoading = false;
      if (data["code"] == "000000") {
        let datas = data["data"];
        let arr: any[] = [];
        Object.keys(datas).forEach((res) => {
          let list = datas[res];
          if (list.length) {
            arr = [...arr, ...list];
          }
        });
        // 获取推送来源过滤列表
        let committerFilterLiat = arr.map((item) => item.committer);
        this.filtersOfStatus = Array.from(new Set(committerFilterLiat)).map(
          (item) => {
            return {
              text: `${item}移交`,
              value: item,
              byDefault: false,
            };
          }
        );

        this.transferedListDataAll = arr;
        // if (this.statusSelect.length === 0) {
        //   this.transferedListDataAll = arr;
        // } else {
        //   this.transferedListDataAll = arr.filter((item: any) => {
        //     return this.statusSelect.indexOf(item.committer) !== -1;
        //   });
        // }
        this.total1All = this.transferedListDataAll.length;
        this.total1 = this.transferedListDataAll.length;
        this.transferedPageIndex = 1;
        this.transferedListData = this.transferedListDataAll.slice(
          this.transferedPagesize * (this.transferedPageIndex - 1),
          this.transferedPagesize * this.transferedPageIndex
        );
        this.transferedRefreshStatus();
      } else {
      }
    });
  }
  changeDrownStatus() {
    this.filterDropdownVisible = !this.filterDropdownVisible;
    if (!this.filterDropdownVisible) this.searchInput1();
  }
  filterChange() {
    this.filterDropdownVisible = false;
    this.searchInput1();
  }
  // 自定义筛选功能
  filterStatusChange(select: any) {
    this.statusSelect = select;
  }
  resetStatus() {
    this.statusSelect = [];
    this.filtersOfStatus.forEach((item) => {
      item.byDefault = false;
    });
    this.filtersOfStatus = JSON.parse(JSON.stringify(this.filtersOfStatus));
    this.filterChange();
  }
  // 全选
  transferedCheckAll(value: Boolean) {
    this.transferedListData.forEach((data) => (data.checked = value));
    this.transferedRefreshStatus();
  }
  transferedRefreshStatus() {
    let allChecked = false;
    let allUnChecked = false;
    let hasChecked = false;
    allChecked =
      this.transferedListDataAll.length > 0 &&
      this.transferedListData.every((value) => value.checked === true);
    allUnChecked = this.transferedListData.every((value) => !value.checked);
    hasChecked = this.transferedListDataAll.some(
      (value) => value.checked === true
    );

    this.transferedAllChecked = allChecked;
    this.transferedIndeterminate =
      (!allChecked && !allUnChecked) || (!allChecked && hasChecked);

    // 获取选中的主机/服务器信息
    this.selectedTransferedDatas[this.transferedPageIndex - 1] = [];
    this.transferedListData.forEach((data) => {
      if (data.checked) {
        this.selectedTransferedDatas[this.transferedPageIndex - 1].push(data);
      }
    });
  }
  //获取pc待认领
  // getPcTable() {
  //     let url = 'warehouse/oneShouldClaim.do'
  //     this.CmdbService.getDataByFullUrl(url).subscribe(data => {
  //         if (data["code"] == "000000") {
  //             if(data['data']['pc']){
  //                 this.pcDatas = data['data']['pc']['resultSet']
  //             }
  //         } else {
  //         }
  //     });
  // }

  //获取host待认领
  // getHostTable() {
  //     let url = 'warehouse/oneShouldClaim.do'
  //     this.CmdbService.getDataByFullUrl(url).subscribe(data => {
  //         if (data["code"] == "000000") {
  //             this.hostDatas = data['data']['host']['resultSet']
  //         } else {
  //         }
  //     });
  // }

  showOrNot(state: number) {
    this.show = state;
  }

  //Host全选
  selectHostAll() {
    if (this.allHostCheck) {
      for (let datas of this.hostDatas) {
        datas.select = true;
        this.anyHostSelect.emit(true);
      }
    } else {
      for (let datas of this.hostDatas) {
        datas.select = false;
        this.anyHostSelect.emit(false);
      }
    }
  }

  changeSelHost() {
    for (let data of this.hostDatas) {
      if (data.select) {
        this.anyHostSelect.emit(true);
        return;
      }
    }
    this.anyHostSelect.emit(false);
  }

  selectedList: any = [];
  allPersonList: any = [];
  allGroupList: any = [];
  //host点击认领
  setMaintainGroupHost(index: number, keepTopology?: boolean) {
    // 认领接口提交中不再响应其它认领/拒绝操作，避免同一批资源并发提交。
    if (this.claimSubmitting) {
      return;
    }
    // 设置是否保留原有拓扑标记
    this.keepOriginalTopology = keepTopology || false;
    let final: any = [];
    if (index === 1 || index === 2) {
      this.listOfDisplayData.forEach((item: any) => {
        if (item.checked) {
          final.push(item);
        }
      });
    } else {
      this.transferedListDataAll.forEach((item: any) => {
        if (item.checked) {
          final.push(item);
        }
      });
    }
    if (final.length === 0) {
      toastr["warning"]("请勾选需要认领或移交的CI", "提示：");
      return;
    }
    this.selectedList = final;
    if (index === 3 && this.keepOriginalTopology) {
      // 移交待确认保留原有拓扑时不需要重新选择拓扑，直接调用认领接口。
      this.claimTransferKeepOriginalTopology();
      return;
    }
    if (index == 1 || index == 3) {
      this.resetClaimSubmitState();
      this.isResetVisible1 = true;
      this.getMaintainGroupAndTopo();
      // $('#shareModal').modal('show')
      // this.showChangeLabelDiv = index;
      let url2 = "maintainGroupMember/getMaintainGroup.do";
      this.CmdbService.getDataByFullUrl(url2).subscribe((data) => {
        if (data["code"] == "000000") {
          this.mainMGroup = data["data"];
          this.searchMGroup = data["data"];
        } else {
          swal("获取维护组失败", data.message, "error");
        }
      });
    } else if (index == 2) {
      let prohibitList: any = ["pod", "云数据库"];
      let flag = this.selectedList.some((res: { [x: string]: any }) =>
        prohibitList.includes(res["设备类型"])
      );
      if (flag) {
        swal(
          "提示",
          "pod、云数据库等云原生对象移交请在容器云平台发起，具体请联系云技术中心同事",
          "error"
        );
        return;
      }
      this.isResetVisible2 = true;
      // // 移交
      this.onSearchOption("");
    } else if (index === 4) {
      // 移交待确认  拒绝
      this.handleTransferHost(false, "");
    }
  }
  claimTransferKeepOriginalTopology() {
    if (this.claimSubmitting) {
      return;
    }
    this.claimSubmitting = true;
    this.claimSubmitAction = "claim";
    this.claimSubmitTip = "正在认领机器，请稍候...";

    let params = {
      confirm: "true",
      instanceID: this.selectedList.map((item: any) => {
        return item.InstanceID || item.instanceID;
      }).join(","),
      onlyChangeOwner: true,
    };

    this.CmdbService.postDataByFullUrl(
      `warehouse/handleTransferHost2.do`,
      params,
      "application/json"
    ).subscribe(
      (data) => {
        if (data["code"] == "000000") {
          swal("认领成功", "", "success");
          this.getTable();
          this.transferNotConfirm();
          this.closeNoticeAfterSuccess();
        } else {
          swal("认领失败", data.message, "error");
        }
        this.resetClaimSubmitState();
      },
      () => {
        swal("认领失败", "请求超时或网络异常，请稍后重试", "error");
        this.resetClaimSubmitState();
      }
    );
  }
  handleTransferHost(confirm: Boolean, type: string) {
    let url = `warehouse/handleTransferHost.do`;
    let checkedId: Array<any> = [];
    this.transferedListDataAll.forEach((item: any) => {
      if (item.checked) {
        checkedId.push(item.instanceID);
      }
    });
    let params = {
      confirm,
      maintainGroupID: this.selMainID,
      instanceID: checkedId.join(","),
      appSystemID: this.appSystemID,
    };
    // 同步到蓝鲸
    if (type && type == "syncToBkCmdb") {
      params["syncToBkCmdb"] = true;
    }
    this.CmdbService.postDataByFullUrl(
      url,
      params,
      "application/json"
    ).subscribe((data) => {
      if (data["code"] == "000000") {
        if (confirm) {
          swal("认领成功", "", "success");
          this.selMainID = "";
          this.isResetVisible1 = false;
          this.appSystemID = "";
          this.maintainKey = "";
          this.closeNoticeAfterSuccess();
        } else {
          swal("拒绝成功", "", "success");
        }
        this.transferNotConfirm();
      } else {
        swal("认领失败", data.message, "error");
      }
    });
  }
  isSelectOptionLoading: boolean = false;
  //引用选项太多时取前100
  onSearchOption(value: string) {
    this.isSelectOptionLoading = true;
    let url =
      "moduleAttributes/getAttributesReference2.do?attributesID=2572" +
      "&keyword=" +
      value;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        this.allPersonList = data.data;
        this.isSelectOptionLoading = false;
      }
    });
  }
  objectKeys = Object.keys;
  hostConfigList: any = {};
  hostTotal = 0;
  hostConfigPageNum = 1;
  activePanelList: any = [];
  showModal() {
    // $('#shareModal').modal('show')
    this.isTransferVisible = true;
    this.transferNotConfirm();
    // this.getFilterSource();
    // this.getHostChangeList();
  }

  closeNoticeAfterSuccess() {
    // 认领或移交成功后，关闭小铃铛通知弹窗。
    this.isTransferVisible = false;
  }

  //主机配置变更
  getHostChangeList() {
    let url =
      "warehouse/showConfigChange.do?pageSize=10&pageNum=" +
      this.hostConfigPageNum;
    this.CmdbService.postDataByFullUrl(url, "").subscribe((data) => {
      if (data["code"] == "000000") {
        this.hostConfigList = data.data.resultSet;
        this.hostTotal = data.data.rowCount;
        for (let temp in this.hostConfigList) {
          this.activePanelList[temp] = { active: false };
        }
      } else {
        swal("获取主机配置变更失败", data.message, "error");
      }
    });
  }
  // 消息订阅
  ordername = "";
  sysname = "";
  isNewsedit = false;
  newseidtid = "";
  newNews() {
    this.newVisible = true;
    this.isNewsedit = false;
  }
  saveNews() {
    let that = this;
    let tList = [];
    for (let i of that.currentList) {
      let ChangeTypeList = [];
      if (i.isNew) {
        ChangeTypeList.push("新增");
      }
      if (i.isChange) {
        ChangeTypeList.push("修改");
      }
      if (i.isDel) {
        ChangeTypeList.push("删除");
      }
      if (!i.options) {
        toastr["error"]("模型不能为空", "消息订阅：");
        return;
      }
      tList.push({
        ID: i.id,
        ModuleID: i.options[2],
        ChangeType: ChangeTypeList.toString(),
      });
    }
    // 保存消息订阅
    let url = "";
    if (!that.isNewsedit) {
      url =
        "subscriptionMessage/insertMessage.do?Name=" +
        that.ordername +
        "&SystemName=" +
        that.sysname +
        "&ModuleID_ChangeTypes=" +
        JSON.stringify(tList);
    } else {
      url =
        "subscriptionMessage/updateMessage.do?ID=" +
        that.newseidtid +
        "&Name=" +
        that.ordername +
        "&SystemName=" +
        that.sysname +
        "&ID_ModuleID_ChangeTypes=" +
        JSON.stringify(tList);
    }
    this.CmdbService.postDataByFullUrl(url, "").subscribe((data) => {
      if (data["code"] == "000000") {
        that.handleNewCancel();
        toastr["success"]("保存成功", "消息订阅：");
        that.getMessageList();
      } else {
        swal("获取支持人员失败", data.message, "error");
      }
    });
  }
  handleNewCancel() {
    this.newVisible = false;
    this.ordername = "";
    this.sysname = "";
    this.currentList = [];
  }

  treeOptions: any[] | null = null; // 模型树
  treeOptionsPath: Object = {}; // 模型树
  currentList: any[] = [];
  // 添加 消息订阅
  addModules() {
    this.currentList.push({
      id: "",
      options: null,
      isNew: false,
      isChange: false,
      isDel: false,
    });
  }
  deleteRow(index: any) {
    this.currentList.splice(index, 1);
  }
  deleteNews(id: any) {
    let that = this;
    let url = "subscriptionMessage/deleteMessage.do?ID=" + id;
    this.CmdbService.postDataByFullUrl(url, "").subscribe((data) => {
      if (data["code"] == "000000") {
        toastr["success"]("删除成功", "消息订阅：");
        that.getMessageList();
      } else {
        swal("删除消息订阅失败", data.message, "error");
      }
    });
  }
  getMessageList() {
    let that = this;

    let url = "subscriptionMessage/getSubscriptionList.do";
    this.CmdbService.postDataByFullUrl(url, "").subscribe((data) => {
      if (data["code"] == "000000") {
        that._dataSet2 = data["data"];
        that.listOfDisplayData2 = data["data"];
        that.total2 = data["data"].length;
        that.loadingData2 = false;
        that._allChecked2 = false;
        that._indeterminate2 = false;
      } else {
        swal("获取消息订阅列表失败", data.message, "error");
      }
    });
  }
  onOptionsChanges(values: any, index: any): void {
    for (let tempi in this.currentList) {
      if (
        JSON.stringify(this.currentList[tempi].options) ==
          JSON.stringify(values) &&
        tempi != index
      ) {
        toastr["error"]("模型重复", "消息订阅：");
        setTimeout(() => {
          this.currentList[index].options = null;
        }, 10);

        return;
      }
    }
  }

  // 编辑消息订阅
  changeNews(temp: any) {
    let that = this;
    let url = "subscriptionMessage/getSubscriptionMessageList.do?ID=" + temp.id;
    this.CmdbService.postDataByFullUrl(url, "").subscribe((data) => {
      if (data["code"] == "000000") {
        that.isNewsedit = true;
        that.newseidtid = temp.id;
        that.newVisible = true;
        that.ordername = temp.name;
        that.sysname = temp.systemName;
        for (let temp of data["data"]) {
          that.currentList.push({
            id: temp.id,
            options: that.treeOptionsPath[temp.moduleID],
            isNew: temp.changeType.indexOf("新增") > -1,
            isChange: temp.changeType.indexOf("修改") > -1,
            isDel: temp.changeType.indexOf("删除") > -1,
          });
        }
      } else {
        swal("获取消息订阅信息失败", data.message, "error");
      }
    });
  }
  // 新建消息订阅
  showNewsModal() {
    let that = this;
    let tempOptions = [];
    that.isNewsVisible = true;
    that.isNewsedit = false;
    that.loadingData2 = true;
    that.getMessageList();
    let url2 = "module/getModuleList.do";
    this.CmdbService.postDataByFullUrl(url2, "").subscribe((data) => {
      if (data["code"] == "000000") {
        tempOptions = data["data"];
        for (let t of tempOptions) {
          t.label = t.ParentCategoryName.substring(
            0,
            t.ParentCategoryName.indexOf("(")
          );
          t.value = t.ParentCategoryID;
          if (t.Children && t.Children.length > 0) {
            for (let c1 of t.Children) {
              c1.label = c1.CategoryName.substring(
                0,
                c1.CategoryName.indexOf("(")
              );
              c1.value = c1.CategoryID;
              if (c1.Children && c1.Children.length > 0) {
                for (let c2 of c1.Children) {
                  let temppath = [];
                  temppath.push(t.ParentCategoryID);
                  temppath.push(c1.CategoryID);
                  temppath.push(c2.moduleID);
                  c2.label = c2.moduleName.substring(
                    0,
                    c2.moduleName.indexOf("(")
                  );
                  c2.value = c2.moduleID;
                  c2.isLeaf = true;
                  that.treeOptionsPath[c2.moduleID] = temppath;
                }
                c1.children = c1.Children;
              }
            }
            t.children = t.Children;
          }
        }
        that.treeOptions = tempOptions;
      } else {
        swal("获取模型列表失败", data.message, "error");
      }
    });
  }

  ready() {
    // $("#modalDialog").draggable();//为模态对话框添加拖拽
  }

  //添加遮罩层
  // addWindowMask() {
  //     let ngthis = this;
  //     let mask = '<div id="windowMask" unselectable="on" style="display:display;background:#000;filter:alpha(opacity=10);opacity:0.3;left:0px;top:0px;position:fixed;height:100%;width:100%;overflow:hidden;z-index:90;"></div>';
  //     $('body').append(mask);
  //     $('#windowMask').on('click', function () {
  //         $('#windowMask').remove();
  //         ngthis.showChangeLabelDiv = -1;
  //     })
  // }

  //pc全选
  selectPcAll() {
    if (this.allPcCheck) {
      for (let datas of this.pcDatas) {
        datas.select = true;
        this.anyPcSelect.emit(true);
      }
    } else {
      for (let datas of this.pcDatas) {
        datas.select = false;
        this.anyPcSelect.emit(false);
      }
    }
  }

  changeSelPc() {
    for (let data of this.pcDatas) {
      if (data.select) {
        this.anyPcSelect.emit(true);
        return;
      }
    }
    this.anyPcSelect.emit(false);
  }
  searchMaintainGroup() {
    this.searchMGroup = this.mainMGroup.filter((item) => {
      return item.groupName.indexOf(this.maintainKey) > -1;
    });
  }
  //pc点击认领
  setMaintainGroupPc(index: number) {
    this.selmtID = [];
    let arr: Array<any> = [];
    for (let datas of this.pcDatas) {
      if (datas.select) {
        arr.push(datas.InstanceID);
      }
    }
    this.selmtID = arr;

    let curThis = this;
    if (this.selmtID.length == 0) {
      toastr["warning"]("请勾选需要认领的CI", "提示：");
      return;
    }

    // this.addWindowMask();
    this.showChangeLabelDiv = index;

    let url2 = "maintainGroupMember/getMaintainGroup.do";
    this.CmdbService.getDataByFullUrl(url2).subscribe((data) => {
      if (data["code"] == "000000") {
        this.mainMGroup = data["data"];
        this.searchMGroup = data["data"];
      } else {
        swal("认领失败", data.message, "error");
      }
    });
  }

  appSystemID: any;
  chooseMaintain(id: number, maintainID: string) {
    // alert(id)
    this.appSystemID = id;
    this.selMainID = maintainID;
  }

  //选择所属的维护圈子
  chooseGroup(id: string) {
    this.selMainID = id;
    this.isOpenAppSys = !this.isOpenAppSys;
  }

  cancelGroup() {
    this.selMainID = "";
    $("#windowMask").remove();
    this.showChangeLabelDiv = -1;
  }
  isSaving: boolean = false;
  //保存所属的维护圈
  saveGroup() {
    this.isSaving = true;
    let ids = [];
    for (let datas of this.selectedList) {
      ids.push(datas.InstanceID);
    }
    let url =
      "warehouse/setMaintainGroup.do?maintainGroupID=" +
      this.selMainID +
      "&appSystemID=" +
      this.appSystemID;
    let params = "instanceID=" + ids;
    this.CmdbService.postDataByFullUrl(url, params).subscribe((data) => {
      if (data["code"] == "000000") {
        swal("认领成功", "", "success");
        //提醒父组件重新发请求获取数据
        this.uploadFlag.emit(Math.random());
        this.selectedList = [];
        this._allChecked = false;
        this._indeterminate = false;
        this.selMainID = "";
        this.appSystemID = "";
        this.isResetVisible1 = false;
        this.maintainKey = "";

        // $('#shareModal').modal('hide')
        // $('.modal-backdrop').remove()

        // this.getHostTable()
        // this.getPcTable()
        this.getTable();
        setTimeout(() => {
          this.isSaving = false;
        }, 2000);
      } else {
        swal("认领失败", data.message, "error");
        setTimeout(() => {
          this.isSaving = false;
        }, 2000);
      }
    });
    $("#windowMask").remove();
    this.showChangeLabelDiv = -1;
  }
  isTransferVisible = false; //
  selectModalType = 0;
  isResetVisible1 = false; //认领
  isResetVisible2 = false; //移交
  isNewsVisible = false; // 消息订阅
  //1认领2移交 移交待确认机器 index === 1 && selectModalType === 1
  handleResert(index: any, type: string) {
    let ids = [];
    for (let datas of this.selectedList) {
      ids.push(datas.moduleInstanceID);
    }
    if (index == 1 && this.selectModalType === 0) {
      // 待认领机器认领
      this.saveGroup();
    } else if (index == 2) {
      // 移交
      let receiverObj = this.allPersonList.find((person: Object) => {
        return person["ID"] === this.selectedPerson;
      }) || { Name: "" };
      let receiver = {
        id: receiverObj.ID,
        gonghao: receiverObj.Name.split("|")[1],
        name: receiverObj.Name.split("|")[0],
        dept: receiverObj.Name.split("|")[2],
      };
      let getList = (list: any) => {
        return list.map((item: any) => {
          let data = {
            instanceID: item.InstanceID,
            hostId: item.moduleInstanceID,
            hostName: item["名称"],
            IP: item.ip,
            type: item["设备类型"],
            moduleID: item["moduleID"],
          };

          if (item["设备类型"] === "主机") {
            data["yunweifuzeren"] = item["运维负责人"];
          } else {
            data["yunweifuzeren"] = item["资产负责人"];
          }
          return data;
        });
      };
      // let hosts: Array<any> = this.selectedList.filter((item: Object) => {
      //   return !item["所属应用系统"];
      // });
      // hosts = getList(this.selectedList);
      // let hostsHasSystem: Array<any> = this.selectedList.filter(
      //   (item: Object) => {
      //     return item["所属应用系统"];
      //   }
      // );
      // hostsHasSystem = getList(hostsHasSystem);
      let hostsHasSystem: any = [];
      let params = {
        receiver,
        hosts: getList(this.selectedList),
        hostsHasSystem,
      };
      let url = "warehouse/transfer.do";
      this.CmdbService.postDataByFullUrl(
        url,
        params,
        "application/json"
      ).subscribe((data) => {
        if (data["code"] == "000000") {
          swal("移交已发起，等待接收人在OA-事务中心处理", "", "success");
          this.isResetVisible2 = false;
          this.uploadFlag.emit(Math.random());
          this.selectedList = [];
          this.selectedPerson = "";
          this.getTable();
          this.transferNotConfirm();
          this.closeNoticeAfterSuccess();
        } else {
          swal("获取支持人员失败", data.message, "error");
        }
      });
    } else if (index == 1 && this.selectModalType === 1) {
      // 移交待确认机器移交
      if (type && type == "syncToBkCmdb") {
        this.handleTransferHost(true, "syncToBkCmdb");
      } else {
        this.handleTransferHost(true, "");
      }
    }
  }
  handleTransferCancel(): void {
    this.isTransferVisible = false;
    this.selectedList = [];
    this._allChecked = false;
    this._indeterminate = false;
    this.listOfDisplayData.forEach((item: any) => {
      item.checked = false;
    });
  }

  handleNewsCancel(): void {
    this.isNewsVisible = false;
  }

  handleResetCancel(): void {
    if (this.claimSubmitting) {
      return;
    }
    this.isResetVisible1 = false;
    this.isResetVisible2 = false;
    this.selMainID = "";
    this.selectedPerson = "";
    this.appSystemID = "";
    this.maintainKey = "";
    this.keepOriginalTopology = false;
    this.resetClaimSubmitState();
  }

  keyword: string = "";
  keywordList: any[] = [];
  searchInput() {
    this._pageIndex = 1;
    this.keywordList = this.listOfDisplayData.filter((data: any) => {
      let flag = false;
      let types: any = ["主机", "pod", "云数据库"];
      if (!types.includes(data["设备类型"])) {
        flag = data["标签名称"].includes(this.keyword);
      } else {
        flag = data["名称"].includes(this.keyword);
      }
      return flag || data["ip"].includes(this.keyword);
    });
    this.currentPageDataChange();
  }
  currentPageSizeChange(event: number) {
    this._pagesize = event;
    this.currentPageDataChange();
  }
  // 待认领机器
  currentPageDataChange(): void {
    let tempList: any[] = [];
    tempList = this.keyword ? this.keywordList : this.listOfDisplayData;
    this.displayData = tempList.slice(
      this._pagesize * (this._pageIndex - 1),
      this._pagesize * this._pageIndex
    );
    this.total = tempList.length;
    this.refreshStatus();
  }

  keyword1: string = "";
  keywordList1: any[] = [];
  searchInput1() {
    this.transferedPageIndex = 1;
    this.keywordList1 = this.transferedListDataAll.filter((data: any) => {
      let flag =
        data["ip"].includes(this.keyword1) ||
        data["hostName"].includes(this.keyword1);
      if (this.statusSelect.length) {
        return flag && this.statusSelect.indexOf(data.committer) !== -1;
      } else {
        return flag;
      }
    });
    this.currentPageDataChange1();
  }
  // 移交待确认
  currentPageDataChange1(): void {
    let tempList1: any[] = [];
    tempList1 =
      this.keyword1 || this.statusSelect.length
        ? this.keywordList1
        : this.transferedListDataAll;
    this.transferedListData = tempList1.slice(
      this.transferedPagesize * (this.transferedPageIndex - 1),
      this.transferedPagesize * this.transferedPageIndex
    );
    this.total1 = tempList1.length;
    this.transferedRefreshStatus();
  }

  currentPageSizeChange1(event: number) {
    this.transferedPagesize = event;
    this.currentPageDataChange1();
  }

  refreshStatus(): void {
    if (this.listOfDisplayData.length === 0) {
      this._allChecked = false;
      this._indeterminate = false;
      return;
    }
    let allChecked = false;
    let allUnChecked = false;
    let hasChecked = false;
    allChecked =
      this.listOfDisplayData.length > 0 &&
      this.displayData.every((value) => value.checked === true);
    allUnChecked = this.displayData.every((value) => !value.checked);
    hasChecked = this.listOfDisplayData.some((value) => value.checked === true);
    this._allChecked = allChecked;
    this._indeterminate =
      (!allChecked && !allUnChecked) || (!allChecked && hasChecked);
  }
  sortName: string | null = null;
  sortValue: string | null = null;
  sort(sort: { key: string; value: string }): void {
    this.sortName = sort.key;
    this.sortValue = sort.value;
    this.sortsearch();
  }

  sortsearch() {
    setTimeout(() => {
      this.listOfDisplayData = [];
    }, 10);
    const that = this;
    const tdata = that._dataSet;
    if (that.sortName && that.sortValue) {
      setTimeout(() => {
        let tempsortlist = tdata.sort((a: any, b: any) =>
          that.sortValue === "ascend"
            ? a[that.sortName] > b[that.sortName]
              ? 1
              : -1
            : b[that.sortName] > a[that.sortName]
            ? 1
            : -1
        );
        that.listOfDisplayData = tempsortlist;
        that.loadingData = false;
      }, 10);
    } else {
      setTimeout(() => {
        that.listOfDisplayData = tdata;
        that.loadingData = false;
      }, 10);
    }
    this.currentPageDataChange();
  }

  sortConfirmName: string | null = null;
  sortConfirmValue: string | null = null;
  sortConfirm(sort: { key: string; value: string }): void {
    this.sortConfirmName = sort.key;
    this.sortConfirmValue = sort.value;
    this.sortConfirmSearch();
  }
  sortConfirmSearch() {
    const that = this;
    setTimeout(() => {
      let dataList = that.transferedListDataAll;
      if (!that.sortConfirmValue)
        return (that.transferedListData = dataList.slice(
          that.transferedPagesize * (that.transferedPageIndex - 1),
          that.transferedPagesize * that.transferedPageIndex
        ));
      dataList.sort((a: any, b: any) =>
        that.sortConfirmValue === "ascend"
          ? a[that.sortConfirmName] > b[that.sortConfirmName]
            ? 1
            : -1
          : b[that.sortConfirmName] > a[that.sortConfirmName]
          ? 1
          : -1
      );
      that.transferedListData = dataList.slice(
        that.transferedPagesize * (that.transferedPageIndex - 1),
        that.transferedPagesize * that.transferedPageIndex
      );
    }, 10);
    this.currentPageDataChange1();
  }
  _checkAll(value: boolean): void {
    this.displayData.forEach((data: any) => (data.checked = value));
    this.refreshStatus();
  }

  // 消息订阅部分
  currentPageDataChange2($event: Array<any>): void {
    this.displayData2 = $event;
  }

  refreshStatus2(): void {
    if (this.listOfDisplayData2.length === 0) {
      this._allChecked2 = false;
      this._indeterminate2 = false;
      return;
    }
    const allChecked = this.displayData2.every(
      (value: any) => value.checked === true
    );
    const allUnChecked = this.displayData2.every(
      (value: any) => !value.checked
    );
    this._allChecked2 = allChecked;
    this._indeterminate2 = !allChecked && !allUnChecked;
  }

  sortName2: string | null = null;
  sortValue2: string | null = null;
  sort2(sort: { key: string; value: string }): void {
    this.sortName2 = sort.key;
    this.sortValue2 = sort.value;
    this.sortsearch2();
  }

  sortsearch2() {
    setTimeout(() => {
      this.listOfDisplayData2 = [];
    }, 10);
    const that = this;
    if (that.sortName2 && that.sortValue2) {
      const tdata = JSON.parse(JSON.stringify(that._dataSet2));
      setTimeout(() => {
        let tempsortlist = tdata.sort((a: any, b: any) =>
          that.sortValue2 === "ascend"
            ? a[that.sortName2] > b[that.sortName2]
              ? 1
              : -1
            : b[that.sortName2] > a[that.sortName2]
            ? 1
            : -1
        );
        that.listOfDisplayData2 = tempsortlist;
        that.loadingData2 = false;
      }, 10);
    } else {
      setTimeout(() => {
        that.listOfDisplayData2 = that._dataSet2;
        that.loadingData2 = false;
      }, 10);
    }
  }
  _checkAll2(value: boolean): void {
    this.displayData2.forEach((data: any) => (data.checked = value));
    this.refreshStatus2();
  }
  // 全局搜索重置
  // reset() {
  //   this.keywords = "";
  // }

  // 全局搜索查询
  // search() {
  //   let temp = this.keywords.replace(/^\s+|\s+$/gm, "");
  //   this.keywords = temp;
  //   this.router.navigate(["/main/global-search"], {
  //     queryParams: { keywords: this.keywords, moduletype: this.moduletype },
  //   });
  //   // this.router.navigate(["/main/resource-main"], {
  //   //   queryParams: { keywords: this.keywords },
  //   // });
  // }
  //登出
  checkoutlog() {
    let curThis = this;
    swal(
      {
        title: "确定要退出系统吗？",
        // text: "You will not be able to recover this imaginary file!",
        type: "warning",
        showCancelButton: true,
        confirmButtonClass: "btn-danger",
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        closeOnConfirm: true,
        closeOnCancel: true,
      },
      function (isConfirm: any) {
        if (isConfirm) {
          curThis.outlogin();
          if (curThis.webSocket) {
            curThis.webSocket.close();
          } else {
            console.log("没有连接");
          }
        } else {
          return;
        }
      }
    );
  }

  outlogin() {
    let url = "user/logout.do";
    this.CmdbService.getData(url).subscribe((data: any) => {
      // if (data["code"] == "000000") {
      // } else {
      // }
    });
    let isremeber = new cookie().getCookieValue("remember");
    if (isremeber == "true" || isremeber == true) {
    } else {
      new cookie().deleteCookie("userID", "/");
      new cookie().deleteCookie("userName", "/");
      new cookie().deleteCookie("trueName", "/");
      new cookie().deleteCookie("sessionID", "/");
      new cookie().deleteCookie("password", "/");
      new cookie().deleteCookie("img", "/");
      new cookie().deleteCookie("isAdmin", "/");
      new cookie().deleteCookie("loginpass", "/");
      new cookie().deleteCookie("loginuser", "/");
      new cookie().deleteCookie("hireID", "/");
      new cookie().deleteCookie("menu", "/");
    }

    this.router.navigate(["/", "login"]);
  }

  // confirm(title: string, text: string, type: string = 'info', showCancelButton: boolean, afterConfirm?: any, params?: any, closeOnConfirm?: any, closeOnCancel?: any, confirmButtonClass: string = 'btn-danger') {
  //     swal({
  //         title: title,
  //         text: text,
  //         type: type,
  //         allowOutsideClick: false,
  //         showConfirmButton: true,
  //         showCancelButton: showCancelButton,
  //         confirmButtonClass: confirmButtonClass,
  //         cancelButtonClass: '',
  //         confirmButtonText: '确认',
  //         cancelButtonText: '取消',
  //         closeOnConfirm: closeOnConfirm,
  //         closeOnCancel: closeOnCancel
  //     }, (isConfirm: boolean) => {
  //         if (isConfirm && showCancelButton) {
  //             setTimeout(() => {
  //                 afterConfirm(params);
  //             }, 200)

  //         }
  //     })
  // }

  //验证密码
  validationpassword() {
    if (this.oldpassword == "") {
      this.error = "请填写原密码";
      this.openAlert();
      document.getElementsByName("oldpassword")[0].focus();
      return false;
    } else {
      let oldpass = new md5().hex_md5(this.oldpassword);
      if (oldpass != this.userPassword) {
        this.error = "原密码不正确";
        this.openAlert();
        document.getElementsByName("oldpassword")[0].focus();
        return false;
      }
    }
    let regex =
      /(?=.*[0-9])(?=.*[A-Z])(?=.*[a-z])(?=.*[\W_])(?=.*[\S]).{12,32}$/;
    if (!regex.test(this.newpassword)) {
      this.error =
        "新密码长度需为12到32个字符/至少包含一个数字、大小写字母/至少包含一个特殊字符或下划线";
      this.openAlert();
      document.getElementsByName("newpassword")[0].focus();
      return false;
    }
    // let reg = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,10}$/
    // if (this.newpassword.length < 12) {
    //   this.error = "新密码长度不能少于12位";
    //   this.openAlert();
    //   document.getElementsByName("newpassword")[0].focus();
    //   return false;
    // }
    if (this.newpassword != this.new2password) {
      this.error = "两次密码不一致";
      this.openAlert();
      document.getElementsByName("new2password")[0].focus();
      return false;
    }
    return true;
  }
  //修改密码
  modifypassword() {
    if (this.validationpassword()) {
      this.closeAlert();
      let newpass = new md5().hex_md5(this.newpassword);
      let userInfo = {
        loginname: this.userName,
        username: this.userTrueName,
        password: newpass,
        id: this.userID,
        hireID: this.hireID,
      };
      let url = "user/modifyUser.do?";
      let param = "userInfo=" + JSON.stringify(userInfo);
      this.CmdbService.postDataByFullUrl(url, param).subscribe((data) => {
        if (data.code == "000000") {
          swal("密码修改成功", "请重新登录", "success");
          $("#responsive1").modal("hide");
          this.router.navigate(["/", "login"]);
        } else {
          swal("密码修改失败", data.message, "error");
        }
      });
    }
  }

  changePass() {
    this.oldpassword = "";
    this.newpassword = "";
    this.new2password = "";
    $("#responsive1").modal("show");
  }
  closeAlert() {
    var alertInfo = document.getElementsByClassName("alert alert-danger");
    this.renderer.setElementStyle(alertInfo[0], "display", "none");
  }
  openAlert() {
    var alertInfo = document.getElementsByClassName("alert alert-danger");
    this.renderer.setElementStyle(alertInfo[0], "display", "");
  }

  redirectAll() {
    this.router.navigate(["/main/resource-main"]);
  }

  ngOnChanges() {
    this.getTable();
    // this.getPcTable()
    // this.getHostTable()
    this.ready();
  }
}
