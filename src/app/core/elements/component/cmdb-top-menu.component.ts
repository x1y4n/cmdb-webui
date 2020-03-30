import {
  Component,
  OnInit,
  OnChanges,
  Input,
  EventEmitter,
  Output,
  Renderer,
  ComponentFactoryResolver
} from "@angular/core";
import {
  Route,
  ActivatedRoute,
  Router,
  NavigationStart
} from "@angular/router";
import { CmdbService } from "../../service/cmdb-service.service";

declare var config: any;
import { Observable } from "rxjs/Observable";

declare var cookie: any;
declare var Base64: any;
declare var md5: any;
declare var $: any;
declare let toastr: any;
declare let swal: any;

@Component({
  selector: "cmdb-top-menu",
  templateUrl: "./../view/cmdb-top-menu.component.html",
  styleUrls: ["./style.css"]
})
export class CmdbTopMenuComponent implements OnInit {
  userImg: string;
  userName: string;
  userPassword: string;
  userTrueName: string;
  userID: string;

  webSocket: WebSocket;
  total: number;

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

  // 全局搜索关键字
  keywords: string = "";

  maintainKey: string = "";
  searchBoxWidth: string;
  url: string = "/loginCount/";

  currentSite: string = this.CmdbService.currentSite;
  // 认领移交部分
  _allChecked = false;
  _dataSet: any = [];
  _indeterminate = false;
  listOfDisplayData: any = [];
  loadingData = false;
  displayData: any = [];
  isAll: boolean = false;
  selectedPerson: any = "";
  selectedGroup: any = "";

  constructor(
    private router: Router,
    private CmdbService: CmdbService,
    private route: ActivatedRoute,
    private renderer: Renderer
  ) {}

  ngOnInit() {
    this.router.events
      .filter(event => event instanceof NavigationStart)
      .subscribe((res: any) => {
        if (res.url.indexOf("/main/resource-main?keywords") == -1) {
          this.keywords = "";
        }
      });

    this.getTable();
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
      hideMethod: "fadeOut"
    };

    this.userName = this.CmdbService.getUserName(); //loginname
    this.userPassword = this.CmdbService.getUserPassword();
    this.userImg = config.webServer + this.CmdbService.getUserImg();
    this.userTrueName = this.CmdbService.getUserTrueName(); //username
    this.userID = this.CmdbService.getUserID();
    this.CmdbService.getSize().subscribe(size => {
      this.flag == 1 ? (this.flag = 2) : (this.flag = 1);
    });

    this.CmdbService.getUser().subscribe(user => {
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

    if (this.webSocket) {
      console.log("已经建立连接");
      return;
    } else {
      this.webSocket = new WebSocket(
        config.webSocketServer + this.url + this.userID
      );
    }
    this.webSocket.onopen = function() {
      console.log("打开连接");
    };
    this.webSocket.onclose = function() {
      console.log("关闭连接");
    };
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
    window.addEventListener("resize", function() {
      if (document.body) {
        let screenWidth = document.body.offsetWidth;
        _this.searchBoxWidth = screenWidth - 850 + "px";
        console.log(screenWidth);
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

  getTable() {
    const that = this;
    let url = "warehouse/oneShouldClaim.do?";
    this.CmdbService.getDataByFullUrl(url).subscribe(data => {
      if (data["code"] == "000000") {
        let datas = data["data"];

        that.total = datas.host.rowCount;
        if(that.isTransferVisible&&that.total == 0){
          that.isTransferVisible = false
        }
        // if(data['data']['pc']){
        //     this.pcDatas = data['data']['pc']['resultSet']
        // }
        // this.hostDatas = data['data']['host']['resultSet']
        that._dataSet = data["data"]["host"]["resultSet"];
        that.listOfDisplayData = data["data"]["host"]["resultSet"];
        that.loadingData = false;
        that._allChecked = false;
        that._indeterminate = false;
        that.isAll = false;
      } else {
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
  setMaintainGroupHost(index: number) {
    let final: any = [];
    this.listOfDisplayData.forEach((item: any) => {
      if (item.checked) {
        final.push(item);
      }
    });
    if (final.length === 0) {
      toastr["warning"]("请勾选需要认领或移交的CI", "提示：");
      return;
    }
    this.selectedList = final;
    if (index == 1) {
      this.isResetVisible1 = true;
      // $('#shareModal').modal('show')
      // this.showChangeLabelDiv = index;
      let url2 = "maintainGroupMember/getMaintainGroup.do";
      this.CmdbService.getDataByFullUrl(url2).subscribe(data => {
        if (data["code"] == "000000") {
          this.mainMGroup = data["data"];
          this.searchMGroup = data["data"];
        } else {
          swal("获取维护组失败", data.message, "error");
        }
      });
    } else if (index == 2) {
      this.isResetVisible2 = true;
      // 移交
      let url =
        "warehouse/getWarehouseInstance.do?moduleID=88&maintain=0&pageNum=1&pageSize=999999";
      this.CmdbService.postDataByFullUrl(url, "").subscribe(data => {
        if (data["code"] == "000000") {
          this.allPersonList = data["data"]["resultSet"];
        } else {
          swal("获取支持人员失败", data.message, "error");
        }
      });
    }
  }

  showModal() {
    // $('#shareModal').modal('show')
    this.isTransferVisible = true;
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
    this.searchMGroup = this.mainMGroup.filter(item => {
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
    this.CmdbService.getDataByFullUrl(url2).subscribe(data => {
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
  isSaving: boolean = false
  //保存所属的维护圈
  saveGroup() {
    this.isSaving = true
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
    this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
      if (data["code"] == "000000") {
        swal("认领成功", "", "success");
        //提醒父组件重新发请求获取数据
        this.uploadFlag.emit(Math.random());
        this.selectedList = [];
        this._allChecked = false
        this._indeterminate = false;
        this.selMainID = "";
        this.appSystemID = "";
        this.isResetVisible1 = false;
        this.maintainKey = ''
        
        // $('#shareModal').modal('hide')
        // $('.modal-backdrop').remove()

        // this.getHostTable()
        // this.getPcTable()
        this.getTable();
        setTimeout(() => {
          this.isSaving = false
      }, 2000);
      } else {
        swal("认领失败", data.message, "error");
        setTimeout(() => {
          this.isSaving = false
      }, 2000);
      }
    });
    $("#windowMask").remove();
    this.showChangeLabelDiv = -1;
  }
  isTransferVisible = false;
  isResetVisible1 = false; //认领
  isResetVisible2 = false; //移交
  //1认领2移交
  handleResert(index: any) {
    let ids = [];
    for (let datas of this.selectedList) {
      ids.push(datas.moduleInstanceID);
    }
    if (index == 1) {
      this.saveGroup()
    } else {
      // 移交
      let params = "personId=" + this.selectedPerson;
      let url =
        "warehouse/transfer.do?personId=" +
        this.selectedPerson +
        "&hostIds=" +
        ids.join(",");
      this.CmdbService.postDataByFullUrl(url, "").subscribe(data => {
        if (data["code"] == "000000") {
          swal("移交成功", "", "success");
          this.isResetVisible2 = false;
          this.selectedList = [];
          this.uploadFlag.emit(Math.random());
          this.selectedList = [];
          this.selectedPerson = "";
          this.getTable();
        } else {
          swal("获取支持人员失败", data.message, "error");
        }
      });
    }
  }
  handleTransferCancel(): void {
    this.isTransferVisible = false;
    this.selectedList = []
    this._allChecked = false
    this._indeterminate = false
    this.listOfDisplayData.forEach((item: any) => {
      item.checked = false
    });
  }
  handleResetCancel(): void {
    this.isResetVisible1 = false;
    this.isResetVisible2 = false;
    this.selMainID = "";
    this.selectedPerson = "";
    this.appSystemID = "";
    this.maintainKey = ''
  }
  currentPageDataChange($event: Array<any>): void {
    this.displayData = $event;
  }
  refreshStatus(): void {
    if (this.listOfDisplayData.length === 0) {
      this._allChecked = false;
      this._indeterminate = false;
      return;
    }
    const allChecked = this.displayData.every((value:any) => value.checked === true);
    const allUnChecked = this.displayData.every((value:any) => !value.checked);
    this._allChecked = allChecked;
    this._indeterminate = !allChecked && !allUnChecked;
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
    if (that.sortName && that.sortValue) {
      setTimeout(() => {
        let tempsortlist = that._dataSet.sort((a:any, b:any) =>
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
        that.listOfDisplayData = this._dataSet;
        that.loadingData = false;
      }, 10);
    }
  }
  _checkAll(value: boolean): void {
    this.displayData.forEach((data:any) => (data.checked = value));
    this.refreshStatus();
  }

  // 全局搜索重置
  reset() {
    this.keywords = "";
  }

  // 全局搜索查询
  search() {
    let temp = this.keywords.replace(/^\s+|\s+$/gm, "");
    this.keywords = temp;
    this.router.navigate(['/main/global-search'], { queryParams: { keywords: this.keywords } })
    // this.router.navigate(["/main/resource-main"], {
    //   queryParams: { keywords: this.keywords }
    // });
  }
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
        closeOnCancel: true
      },
      function(isConfirm: any) {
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
      if (data["code"] == "000000") {
      } else {
      }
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
    // let reg = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,10}$/
    if (this.newpassword.length < 6) {
      this.error = "新密码长度不能少于6位";
      this.openAlert();
      document.getElementsByName("newpassword")[0].focus();
      return false;
    }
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
        id: this.userID
      };
      let url = "user/modifyUser.do?";
      let param = "userInfo=" + JSON.stringify(userInfo);
      this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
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
    this.router.navigate(["/main/front-page"]);
  }

  ngOnChanges() {
    this.getTable();
    // this.getPcTable()
    // this.getHostTable()
    this.ready();
  }
}
