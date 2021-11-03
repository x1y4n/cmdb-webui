import { Component, OnInit, Output, Input, EventEmitter } from "@angular/core";
// import "layui"
import * as XLSX from "xlsx";
import { Observable } from "rxjs/Observable";

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var swal: any;
declare var laydate: any;
declare var layer: any;

@Component({
  selector: "reportCenter-tableView",
  templateUrl: "../view/reportCenterTableView.component.html",
  styleUrls: [
    "./reportcenter.css",
    `.float_header {
        position: relative;
        top: expression(eval(this.parentElement.parentElement.parentElement.scrollTop-2));
        background-color: #5D7B9D;
        color: White;
        font-weight: bold;
        height: 20px;
        z-index: 2;
        }
        .table tbody tr td{
            font-size: 12px;
            padding:5px
        }
        .table thead tr th{
            font-size: 12px;
            padding:5px
        }
    `,
  ],
})
export class reportCenterTableView implements OnInit {
  fixedColumnIndex: Array<string> = [];
  fixedColumnCount: number = 5;
  curRowID: number;
  InstanceAttribute: Array<any> = [];
  relationshipModuleName: Array<any> = [];
  detailRelationListArray: Array<any> = [];
  detailRelationListArrayShow: Array<any> = [];
  modueleListArray: Array<any> = [];
  @Input() type: string = "";
  queryType: string = "";
  equipStatus: string = "";
  queryTime: string = "";
  loadingList: string = "";
  pageHeight: number = 0;
  totalPage: number = 0;
  totalNumber: number = 0;
  selectPage: number = 1;
  selectPage2: number = 1;
  blackrateList: Array<any> = [];
  instanceName: string = "";
  instanceID: number = -1;
  modelID: number = -1;
  modelName: string = "";
  pageSize: number = 14;
  keyword: string = "";
  blackSubsys: Array<any> = [];
  blackmodel: Array<any> = [];
  modelblackrateList: Array<any> = [];
  wait: any;
  kblselect: number = 1;
  loginInfoList: Array<any> = [];
  claimRateList: Array<any> = [];
  @Output()
  back = new EventEmitter<string>();
  comprehensiveArray: Array<any> = [
    { name: "设备到期时查询", type: "Equipment_expires" },
    { name: "设备健康状态", type: "Equipment_health_status" },
    { name: "核对查询", type: "Check_query" },
  ];
  selectType: string = "";
  equipStatusArray: Array<any> = [];
  rkValue: string = "";
  condition: string = "";

  // 空白率
  modelRequired: string = "";
  dateType: Object = {};
  modelRequiredList: Array<any> = ["必填项", "全部"];
  dateTypeList: Array<any> = [];

  // 意见反馈列表
  opinionListkey = [
    { label: "反馈id", value: "id" },
    { label: "反馈内容", value: "feedbackContent" },
    { label: "反馈人", value: "feedbackPerson" },
    { label: "附件", value: "feedbackAttachmentPath" },
    { label: "反馈类型", value: "feedbackType" },
    { label: "反馈时间", value: "feedbackTime" },
    { label: "处理时间", value: "handleTime" },
  ];
  opinionList: Array<any> = [];

  // 错误反馈列表
  errorListkey = [
    { label: "反馈id", value: "id" },
    { label: "名称", value: "moduleInstanceName" },
    { label: "IP", value: "ip" },
    { label: "来源", value: "moduleName" },
    { label: "属性错误", value: "attributeValueIncorrect" },
    { label: "关系错误", value: "relationshipIncorrect" },
    { label: "备注", value: "remarks" },
    { label: "反馈时间", value: "feedbackTime" },
    { label: "反馈人", value: "feedbackPerson" },
    { label: "处理时间", value: "handleTime" },
  ];
  errorList: Array<any> = [];

  getRequestModel() {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "consumeGraph/queryBlankRateOfAllModule.do",
      data: {
        moduleID: this.modelID,
        limitDateAttr: self.dateType,
        required: self.modelRequired == "必填项" ? true : false,
        startTime: $("#test2").val(),
        endTime: $("#test3").val(),
      },
      success: function (data: any) {
        if (data.code == "000000") {
          layer.close(self.wait);
          if (
            JSON.stringify(data.data) == "{}" ||
            JSON.stringify(data.data[self.modelName]) == "{}"
          ) {
            self.modelblackrateList = [];
            toastr["warning"]("没有数据");
            return;
          }

          let tempList: Array<any> = [];
          let blist = [];
          for (let t in data.data[self.modelName]) {
            blist.push({ name: t, blackrate: data.data[self.modelName][t] });
          }
          tempList.push({ name: self.modelName, brlist: blist });
          self.modelblackrateList = tempList;
        }
      },
      dataType: "json",
    });
  }

  constructor() {}

  ngOnInit() {
    this.relationshipModuleName = [];
    this.InstanceAttribute = [];
    this.detailRelationListArray = [];
    this.loadingList = "loadingSuccess";
    this.pageHeight = document.documentElement.clientHeight - 280;
    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 280;
      });
    this.detailRelationListArrayShow = [];
    this.getSubsysBlack();
    this.getAllModel();
    // 登录时长
    this.getLoginInfo();
    this.getClaimRate();
    this.getRemovedMachine();
    this.getOpinionList();
    this.getErrorList();
    this.getMaintainGroupList();
    this.getPersonList("", 0);
    this.getSystemList("");
    this.getMachineRoomList();
  }
  ngAfterViewInit() {
    if (this.type == "Device_in_and_out") {
      laydate.render({
        elem: "#test2",
        range: "~",
        theme: "#3A88FF",
        value: "",
      });
    }
    //综合查询默认
    // if(this.type=='comprehensiveSerach'){
    //     this.selectType=='Equipment_expires'
    // }
  }
  showOrNot(state: number) {
    this.kblselect = state;
  }
  getLoginInfo() {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "consumeGraph/countUserLoginNumberAndDuration.do",
      data: {},
      success: function (data: any) {
        if (data.code == "000000") {
          self.loginInfoList = data.data;
        }
      },
      dataType: "json",
    });
  }
  getClaimRate() {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "consumeGraph/countClaimRateByAppSystem.do",
      data: {},
      success: function (data: any) {
        if (data.code == "000000") {
          self.claimRateList = data.data;
        }
      },
      dataType: "json",
    });
  }
  getSubsysBlack() {
    //空白率的应用子系统
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "instance/queryInstance.do?moduleID=108",
      data: {
        pageSize: "10",
        pageNum: this.selectPage2,
        keyword: this.keyword,
      },
      success: function (data: any) {
        if (data.code == "000000") {
          self.blackSubsys = data.data.resultSet;
        }
      },
      dataType: "json",
    });
  }
  // 重名主机 主机名、主机ip、主机状态、支持人员、运维负责人、维护组、所属服务器标签名、所属应用系统、主机创建用户、主机创建时间。
  listOfRepeatType: any = [
    {
      value: 0,
      label: "主机名重复",
      url: "/instance/querySameHost",
      keyList: "repeatHostkey",
    },
    {
      value: 1,
      label: "主机IP为空",
      url: "/instance/queryHostNotIP",
      keyList: "repeatHostkey",
    },
    {
      value: 2,
      label: "主机IP重复",
      url: "/instance/queryHostWithSameIP",
      keyList: "repeatHostkey",
    },
    {
      value: 3,
      label: "服务器机柜编号(坐标)为空",
      url: "/instance/queryServerNoRack",
      keyList: "serverkey",
    },
    {
      value: 4,
      label: "服务器机柜编号(坐标)重复",
      url: "/instance/queryServerWithSameRack",
      keyList: "serverkey",
    },
    {
      value: 5,
      label: "服务器存在*或下架状态异常",
      url: "/instance/queryServerWithDirtyData",
      keyList: "serverkey",
    },
    {
      value: 6,
      label: "同一IP关联多个物理设备",
      url: "/instance/queryEquipmentWithSameIP",
      keyList: "modelkey",
    },
    {
      value: 7,
      label: "近三个月录入CMDB的未认领主机",
      url: "/instance/queryUnclaimedHost",
      keyList: "repeatHostkey",
    },
    {
      value: 8,
      label: "蓝鲸未入库主机",
      url: "/reportForm/getBkNotInStockCmdbCount.do",
      keyList: "LjnohostListKey",
    },
    {
      value: 9,
      label: "蓝鲸cmdb中的主机未被国泰cmdb认领的主机列表",
      url: "/reportForm/getUnclaimedHost.do",
      keyList: "LjnohostListKey2",
    },
    {
      value: 10,
      label: "蓝鲸cmdb中的主机被国泰cmdb认领错维护组的主机列表",
      url: "/reportForm/getFalseClaimHost.do",
      keyList: "ljwronghostListKey",
    },
    {
      value: 11,
      label: "主机安装agent统计与主机自动发现统计（维护组）",
      url: "/reportForm/hostStatistics.do",
      keyList: "ljnoagentListKey",
    },
    {
      value: 12,
      label: "主机安装agent统计与主机自动发现统计（行政组）",
      url: "/reportForm/xzzHostStatistics.do",
      keyList: "ljnoagentListKey2",
    },
  ];
  allkeyList: any = {
    repeatHostkey: [
      { value: "主机", label: "主机名" },
      { value: "IP", label: "主机IP" },
      { value: "状态", label: "主机状态", type: "state" },
      { value: "支持人员", label: "支持人员" },
      { value: "运维负责人", label: "运维负责人" },
      { value: "维护组", label: "维护组" },
      { value: "行政组", label: "行政组" },
      { value: "所属服务器标签名", label: "所属服务器标签名" },
      { value: "所属应用系统", label: "所属应用系统" },
      { value: "CreateUser", label: "主机创建用户" },
      { value: "CreateTime", label: "主机创建时间" },
    ],
    serverkey: [
      { value: "服务器", label: "服务器" },
      { value: "机柜编号", label: "机柜编号" },
      { value: "标签名", label: "服务器标签名" },
      { value: "序列号", label: "序列号" },
      { value: "关联主机名", label: "关联主机名称" },
      { value: "关联主机ip", label: "关联主机IP" },
      { value: "关联主机所属维护组", label: "关联主机维护组" },
      { value: "行政组", label: "行政组" },
      { value: "关联主机的支持人员", label: "关联主机支持人员" },
      { value: "运维负责人", label: "运维负责人" },
      { value: "机柜位置状态", label: "机柜位置" },
      { value: "所在机柜内部坐标", label: "机柜内部坐标" },
    ],
    modelkey: [
      { value: "模型名称", label: "模型名称" },
      { value: "实例名称", label: "实例名称" },
      { value: "IP", label: "IP" },
      { value: "序列号", label: "产品序列号" },
      { value: "支持人员", label: "支持人员" },
    ],
    LjnohostListKey: [
      { label: "蓝鲸业务名", value: "bkBizName" },
      { label: "业务负责人", value: "trueName" },
      { label: "主机数", value: "hostNum", type: "blueclick" },
    ],
    LjnohostListKey2: [
      { label: "蓝鲸业务名称", value: "bkBizName" },
      { label: "主机名称", value: "hostName" },
      { label: "IP", value: "ip" },
    ],
    ljwronghostListKey: [
      { label: "维护组管理员", value: "trueName" },
      { label: "蓝鲸业务名", value: "bkBizName" },
      { label: "主机名", value: "hostName" },
      { label: "IP", value: "ip" },
      { label: "维护组", value: "groupName" },
    ],
    ljnoagentListKey: [
      { label: "行政组", value: "Name" },
      { label: "维护组", value: "GroupName" },
      { label: "维护组管理员", value: "TrueName" },
      { label: "维护组主机总数", value: "hostTotal" },
      { label: "未安装agent主机数", value: "noAgentCount", type: "blueclick" },
      { label: "agent安装率", value: "agentInstallRate" },
      {
        label: "未自动发现主机数",
        value: "noAutoFindCount",
        type: "blueclick",
      },
      { label: "自动发现覆盖率", value: "autoFindInstallRate" },
    ],
    ljnoagentListKey2: [
      { label: "行政组", value: "Name" },
      { label: "主机总数", value: "hostTotal" },
      { label: "未安装agent主机数", value: "noAgentCount" },
      { label: "agent安装率", value: "agentInstallRate" },
      { label: "未自动发现主机数", value: "noAutoFindCount" },
      { label: "自动发现覆盖率", value: "autoFindInstallRate" },
    ],
  };
  statusOptionList: any = [
    "已关机",
    "运行中",
    "已删除",
    "即将到期",
    "已释放",
    "正常",
    "已到期",
    "已下架",
  ]; //主机状态选项
  repeatHostlist: any = [];
  loadingHostList: boolean = false;
  selectedStatus: any = null; // 所选择主机状态
  selectedMaintain12: any = null; // 所选择维护组12
  selectedMaintain2: any = null; // 所选择维护组12
  selectedxz12: any = null; // 所选择xz组类型12
  selectedMaintain: any = []; // 所选择维护组
  selectedxz: any = []; // 所选择xz组
  selectedYunWei: any = []; //所选择运维负责人
  selectedZhiChi: any = []; //所选择支持人员
  selectedSystem: any = []; //所选择应用子系统
  selectedMachineRoom: any = []; //所选机房
  maintainTree: any = []; // 维护组树
  personTree: any = []; // 人员树
  personTree1: any = []; // 人员树运维
  personTree2: any = []; // 人员树支持
  systemTree: any = []; // 系统树
  machineRoomTree: any = []; // 机房树
  repeatType: number;
  modelTypeList: any = [
    "服务器",
    "线路",
    "存储设备",
    "SAN交换机",
    "防火墙",
    "负载均衡",
    "交换机",
    "路由器",
    "安全设备",
  ];
  selectedModelType: any = ["服务器"];
  currentTypeKey: string = "";
  // 数据审计搜索 repeatType1主机名重复 2主机IP为空 3主机IP重复 4服务器机柜编号(坐标)为空 5服务器机柜编号(坐标)重复 6服务器存在*或下架异常
  // 分页部分
  currentPageIndex: number = 1; //当前页
  currentPageSize: number = 10; //当前页大小
  totaldata: number = 0; //总数据
  // 分页部分
  currentPageIndex2: number = 1; //当前页
  currentPageSize2: number = 10; //当前页大小
  totaldata2: number = 0; //总数据
  changerepeatType() {
    this.currentTypeKey = "";
    this.repeatHostlist = [];
    this.selectedMaintain = [];
    this.selectedYunWei = [];
    this.selectedZhiChi = [];
    this.selectedSystem = [];
    this.selectedxz = [];
    this.selectedMachineRoom = [];
    this.selectedModelType = ["服务器"];
    this.selectedMaintain12 = null;
    this.selectedxz12 = null;
    this.selectedStatus = null;
    this.currentPageIndex = 1;
    this.currentPageSize = 10;
    this.totaldata = 0;
    this.searchRepeatHost(1);
  }
  changePageIndex(pagenumber: number) {
    this.searchRepeatHost(0);
  }
  changePageIndex2(pagenumber: number) {
    this.shownoagentDetail(this.selectedMaintain2);
  }
  changePageIndex3(pagenumber: number) {
    this.shownoautofindDetail(this.selectedMaintain2);
  }
  searchRepeatHost(type: number) {
    let self = this;
    if (type == 1) {
      self.currentPageIndex = 1;
      self.currentPageSize = 10;
      self.totaldata = 0;
    }
    self.repeatHostlist = [];
    self.loadingHostList = true;
    let url = self.listOfRepeatType[self.repeatType].url;
    let params = {};
    if (
      self.repeatType == 0 ||
      self.repeatType == 1 ||
      self.repeatType == 2 ||
      self.repeatType == 3 ||
      self.repeatType == 4
    ) {
      params = {
        MaintainGroupIDs:
          self.selectedMaintain.length > 0
            ? JSON.stringify(self.selectedMaintain)
            : "",
        YWPeopleIDs:
          self.selectedYunWei.length > 0
            ? JSON.stringify(self.selectedYunWei)
            : "",
        SystemIDs:
          self.selectedSystem.length > 0
            ? JSON.stringify(self.selectedSystem)
            : "",
        ZCPeopleIDs:
          self.selectedZhiChi.length > 0
            ? JSON.stringify(self.selectedZhiChi)
            : "",
        MachineRoomIDs:
          self.selectedMachineRoom.length > 0
            ? JSON.stringify(self.selectedMachineRoom)
            : "",
        XzzIDs:
          self.selectedxz.length > 0 ? JSON.stringify(self.selectedxz) : "",
        Status: self.selectedStatus ? self.selectedStatus : "",
      };
    } else if (self.repeatType == 6) {
      params = { ModuleNames: JSON.stringify(self.selectedModelType) };
    } else if (self.repeatType == 11 || self.repeatType == 12) {
      params = {
        groupName: self.repeatType == 11 ? self.selectedMaintain12 : "",
        xzzName: self.repeatType == 11 ? self.selectedxz12 : "",
        pageSize: self.currentPageSize,
        pageNum: self.currentPageIndex,
      };
    }
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + url,
      data: params,
      success: function (data: any) {
        if (data.code == "000000") {
          self.currentTypeKey = self.listOfRepeatType[self.repeatType].keyList;
          self.loadingHostList = false;
          if (self.repeatType == 11 || self.repeatType == 12) {
            self.repeatHostlist = data.data.resultSet;
            self.totaldata = data.data.rowCount;
          } else {
            self.repeatHostlist =
              self.repeatType == 8 ||
              self.repeatType == 9 ||
              self.repeatType == 10
                ? data.data.info
                : data.data;
            self.totaldata = self.repeatHostlist.length;
          }
        } else {
          self.repeatHostlist = [];
          self.loadingHostList = false;
          toastr["warning"](data.message);
        }
      },
      dataType: "json",
    });
  }
  // 获取行政组下维护组列表
  getMaintainGroupList() {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer +
        "/authorityOrg/getOrganizationAndMaintionGroupTree.do",
      success: function (data: any) {
        if (data.code == "000000") {
          self.maintainTree = data.data;
        } else {
          self.maintainTree = [];
        }
      },
      dataType: "json",
    });
  }
  isPersonLoading: boolean = false;
  isSystemLoading: boolean = false;
  // 获取支持人员列表
  getPersonList(value: string, type: number) {
    let self = this;
    self.isPersonLoading = true;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer +
        "/moduleAttributes/getAttributesReference2.do?attributesID=2572&keyword=" +
        value,
      success: function (data: any) {
        if (data.code == "000000") {
          if (type == 0) {
            self.personTree = data.data;
            self.personTree1 = data.data;
            self.personTree2 = data.data;
          } else if (type == 1) {
            self.personTree1 = data.data;
          } else if (type == 2) {
            self.personTree2 = data.data;
          }
          self.isPersonLoading = false;
        } else {
          self.personTree = [];
          self.personTree1 = [];
          self.personTree2 = [];
          self.isPersonLoading = false;
        }
      },
      dataType: "json",
    });
  }
  // 获取系统列表
  getSystemList(value: string) {
    let self = this;
    self.isSystemLoading = true;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer +
        "/moduleAttributes/getAttributesReference2.do?attributesID=3152&keyword=" +
        value,
      success: function (data: any) {
        if (data.code == "000000") {
          self.systemTree = data.data;
          self.isSystemLoading = false;
        } else {
          self.systemTree = [];
          self.isSystemLoading = false;
        }
      },
      dataType: "json",
    });
  }
  // 获取机房列表
  getMachineRoomList() {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer +
        "/instance/getInstanceByModuleName.do?moduleName=机房",
      success: function (data: any) {
        if (data.code == "000000") {
          self.machineRoomTree = data.data;
        } else {
          self.machineRoomTree = [];
        }
      },
      dataType: "json",
    });
  }
  // 待下架主机
  removedmachinekey: any = [];
  removedmachinelist: any = [];
  getRemovedMachine() {
    // 待下架主机清单
    let self = this;

    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer + "moduleAttributes/getAttributesList.do?moduleID=83",
      success: function (data: any) {
        if (data.code == "000000") {
          self.removedmachinekey = data.data;
        }
      },
      dataType: "json",
    });
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "consumeGraph/queryPowerOff.do",
      success: function (data: any) {
        if (data.code == "000000") {
          self.removedmachinelist = data.data;
        }
      },
      dataType: "json",
    });
  }
  // 预览图片
  getTrueImageURL(url: any) {
    const url3 = config.webServer + url.substring(1, url.length);
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true, responseType: "blob" },
      url: url3,
      contentType: "application/x-www-form-urlencoded",
      success: function (data: any) {
        var blob = data;
        var fileName = url;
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
      },
    });
  }
  opinionListTotal: number = 0;
  opinionListPageNum: number = 1;
  getOpinionList() {
    // 意见反馈
    let self = this;

    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer +
        `usageFeedback/list.do?pageNum=${self.opinionListPageNum}&&pageSize=10`,
      success: function (data: any) {
        if (data.code == "000000") {
          self.opinionList = data.data.list;
          self.opinionListTotal = data.data.total;
        }
      },
      dataType: "json",
    });
  }
  selUsageIndex: number = -1;
  changeUsageValid(index: number) {
    let self = this;
    this.selIndex = index;
    if (self.opinionList[index].valid) {
      this.toUsageValidSave();
    } else {
      this.realState = self.opinionList[self.selIndex].realState;
      this.isUsageVisible = true;
    }
  }
  isUsageVisible: boolean = false;
  saveUsageValid() {
    this.toUsageValidSave();
  }
  cancelUsageSave() {
    this.getOpinionList();
    this.isUsageVisible = false;
  }
  toUsageValidSave() {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "usageFeedback/isValid.do",
      data: {
        id: self.opinionList[self.selIndex].id,
        valid: self.opinionList[self.selIndex].valid,
        realState: self.opinionList[self.selIndex].valid ? "" : self.realState,
      },
      success: function (data: any) {
        if (data.code == "000000") {
          toastr["success"]("处理成功");
          self.isUsageVisible = false;
        } else {
          toastr["error"](data.message);
        }
        self.getOpinionList();
      },
      dataType: "json",
    });
  }
  changeUsageHandled(index: number) {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "usageFeedback/isHandled.do",
      data: {
        id: self.opinionList[index].id,
        handled: self.opinionList[index].handled,
      },
      success: function (data: any) {
        if (data.code == "000000") {
          toastr["success"]("处理成功");
        } else {
          toastr["error"](data.message);
        }
        self.getOpinionList();
      },
      dataType: "json",
    });
  }
  // 是否推送
  changeUsageResend(index: number) {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "usageFeedback/resend.do",
      data: {
        id: self.opinionList[index].id,
      },
      success: function (data: any) {
        if (data.code == "000000") {
          toastr["success"]("重发成功");
        } else {
          toastr["error"](data.message);
        }
        self.getOpinionList();
      },
      dataType: "json",
    });
  }

  LjnohostdetailListKey: any = [
    { label: "业务负责人", value: "trueName" },
    { label: "蓝鲸业务名", value: "bkBizName" },
    { label: "主机名", value: "hostName" },
    { label: "IP", value: "ip" },
    { label: "维护组", value: "group" },
  ];
  LjnoAgentListKey: any = [
    { label: "主机名称", value: "hostName" },
    { label: "状态", value: "status", type: "state" },
    { label: "所属服务器", value: "pcName" },
    { label: "运维负责人", value: "devOps" },
    { label: "支持人员", value: "supportStaff" },
    { label: "所属应用系统", value: "systemName" },
    { label: "IP", value: "ip" },
    { label: "主机创建人", value: "CreateUser" },
    { label: "主机创建时间", value: "CreateTime" },
  ];
  LjnohostdetailList: any = [];
  ljnohostdetail = false;
  LjnoagentdetailList: any = [];
  ljnoagentdetail = false;
  LjnoautofinddetailList: any = [];
  ljnoautofinddetail = false;
  loadingljnohostList = false;
  loadingljnoagentList = false;
  loadingljnoautofindList = false;
  showHostDetail(isnull: any, key: string, gname: string) {
    if (!isnull) {
      return;
    }
    this.currentPageIndex2 = 1;
    this.currentPageSize2 = 10;
    this.totaldata2 = 0;
    if (key == "noAgentCount") {
      // 未agent
      this.shownoagentDetail(gname);
    } else if (key == "noAutoFindCount") {
      // 未自动发现
      this.shownoautofindDetail(gname);
    }
  }
  // 未agent详情
  shownoagentDetail(gname: string) {
    let self = this;
    if (self.repeatType != 11) {
      return;
    }
    self.ljnoagentdetail = true;
    self.loadingljnoagentList = true;
    self.selectedMaintain2 = gname;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer +
        "/reportForm/noAgentHostInfo.do?groupName=" +
        gname +
        "&pageSize=" +
        this.currentPageSize2 +
        "&pageNum=" +
        this.currentPageIndex2,
      success: function (data: any) {
        if (data.code == "000000") {
          self.LjnoagentdetailList = data.data.resultSet;
          self.loadingljnoagentList = false;
          self.totaldata2 = data.data.rowCount;
        } else {
          self.LjnoagentdetailList = [];
          self.loadingljnoagentList = false;
        }
      },
      dataType: "json",
    });
  }
  // 未自动发现详情
  shownoautofindDetail(gname: string) {
    let self = this;
    if (self.repeatType != 11) {
      return;
    }
    self.ljnoautofinddetail = true;
    self.loadingljnoautofindList = true;
    self.selectedMaintain2 = gname;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer +
        "reportForm/noAutoFindHostInfo.do?groupName=" +
        gname +
        "&pageSize=" +
        this.currentPageSize2 +
        "&pageNum=" +
        this.currentPageIndex2,
      success: function (data: any) {
        if (data.code == "000000") {
          self.LjnoautofinddetailList = data.data.resultSet;
          self.loadingljnoautofindList = false;
          self.totaldata2 = data.data.rowCount;
        } else {
          self.LjnoautofinddetailList = [];
          self.loadingljnoautofindList = false;
        }
      },
      dataType: "json",
    });
  }
  // 未入库主机详情
  showLJDetail(isnull: any, key: string, name: string) {
    // 未入库主机
    let self = this;
    if (self.repeatType != 8 || !isnull || key != "hostNum") {
      return;
    }
    self.ljnohostdetail = true;
    self.loadingljnohostList = true;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer +
        "reportForm/getBkNotInStockCmdbInfo.do?bkBizName=" +
        name,
      success: function (data: any) {
        if (data.code == "000000") {
          self.LjnohostdetailList = data.data.info;
          self.loadingljnohostList = false;
        } else {
          self.LjnohostdetailList = [];
          self.loadingljnohostList = false;
        }
      },
      dataType: "json",
    });
  }
  errorListTotal: number = 0;
  errorListPageNum: number = 1;
  getErrorList() {
    // 错误反馈
    let self = this;

    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url:
        config.webServer +
        `dataFeedback/list.do?pageNum=${self.errorListPageNum}&&pageSize=10`,
      success: function (data: any) {
        if (data.code == "000000") {
          self.errorList = data.data.list;
          self.errorListTotal = data.data.total;
        }
      },
      dataType: "json",
    });
  }
  realState: string = "";
  selIndex: number = -1;
  changeValid(index: number) {
    let self = this;
    this.selIndex = index;
    if (self.errorList[index].valid) {
      this.toValidSave();
    } else {
      this.realState = self.errorList[self.selIndex].realState;
      this.isVisible = true;
    }
  }
  isVisible: boolean = false;
  saveValid() {
    this.toValidSave();
  }
  cancelSave() {
    this.getErrorList();
    this.isVisible = false;
  }
  toValidSave() {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "dataFeedback/isValid.do",
      data: {
        id: self.errorList[self.selIndex].id,
        valid: self.errorList[self.selIndex].valid,
        realState: self.errorList[self.selIndex].valid ? "" : self.realState,
      },
      success: function (data: any) {
        if (data.code == "000000") {
          toastr["success"]("处理成功");
          self.isVisible = false;
        } else {
          toastr["error"](data.message);
        }
        self.getErrorList();
      },
      dataType: "json",
    });
  }
  changeHandled(index: number) {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "dataFeedback/isHandled.do",
      data: {
        id: self.errorList[index].id,
        handled: self.errorList[index].handled,
      },
      success: function (data: any) {
        if (data.code == "000000") {
          toastr["success"]("处理成功");
        } else {
          toastr["error"](data.message);
        }
        self.getErrorList();
      },
      dataType: "json",
    });
  }
  // 是否推送
  changeResend(index: number) {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "dataFeedback/resend.do",
      data: {
        id: self.errorList[index].id,
      },
      success: function (data: any) {
        if (data.code == "000000") {
          toastr["success"]("重发成功");
        } else {
          toastr["error"](data.message);
        }
        self.getErrorList();
      },
      dataType: "json",
    });
  }
  getAllModel() {
    //所有模型
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "module/getAllModuleList.do",
      data: "",
      success: function (data: any) {
        if (data.code == "000000") {
          self.blackmodel = data.data;
        }
      },
      dataType: "json",
    });
  }
  getMoreSubsysBlack() {
    // 加载更多
    let self = this;
    self.selectPage2 = self.selectPage2 + 1;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "instance/queryInstance.do?moduleID=108",
      data: {
        pageSize: "10",
        pageNum: self.selectPage2,
        keyword: self.keyword,
      },
      success: function (data: any) {
        if (data.code == "000000") {
          self.blackSubsys = self.blackSubsys.concat(data.data.resultSet);
        }
      },
      dataType: "json",
    });
  }
  searchModel(key: any) {
    this.keyword = key;
    this.selectPage2 = 1;
    this.getSubsysBlack();
  }
  getBlackRateOfModule(id: any, name: any) {
    //空白率
    let self = this;
    self.modelID = id;
    self.modelName = name;
    self.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    setTimeout(() => {
      laydate.render({
        elem: "#test2",
        theme: "#3A88FF",
        value: "",
      });
      laydate.render({
        elem: "#test3",
        theme: "#3A88FF",
        value: "",
      });
    }, 100);
    self.dateTypeList = [];
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "moduleAttributes/getAttributesList.do",
      data: { moduleID: id },
      success: function (data: any) {
        if (data.code == "000000") {
          for (let i of data.data) {
            if (i.attributesType == "DATE") {
              self.dateTypeList.push(i);
            }
          }
        }
      },
      dataType: "json",
    });

    self.getRequestModel();
  }
  getBlackRate(id: any) {
    //空白率
    let self = this;
    self.instanceID = id;
    self.wait = layer.open({
      type: 3,
      time: 10000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "consumeGraph/queryBlankRateByAppSubSystem.do",
      data: { instanceID: id },
      success: function (data: any) {
        if (data.code == "000000") {
          layer.close(self.wait);
          if (JSON.stringify(data.data) == "{}") {
            self.instanceName = "";
            self.blackrateList = [];
            toastr["warning"]("没有数据");
            return;
          }
          let tempList = [];
          for (let i in data.data) {
            self.instanceName = i;
            for (let j in data.data[i]) {
              let name = j;
              let blist = [];
              for (let t in data.data[i][j]) {
                blist.push({ name: t, blackrate: data.data[i][j][t] });
              }
              tempList.push({ name: name, brlist: blist });
            }
          }
          self.blackrateList = tempList;
        }
      },
      dataType: "json",
    });
  }
  getRequest() {
    //初始化数据
    let self = this;
    self.detailRelationListArray = [];
    self.InstanceAttribute = [];
    self.relationshipModuleName = [];
    self.fixedColumnIndex = [];
    self.modueleListArray = [];
    self.selectPage = 1;
    self.totalNumber = 0;
    self.totalPage = 0;

    let subData = {
      queryType: "",
      startTime: "",
      endTime: "",
    };
    //进行时间分割
    if (this.type == "Device_in_and_out") {
      if (
        $("#test2").val().trim().length > 0 &&
        $("#test2").val().indexOf("~") != -1
      ) {
        let time = $("#test2").val().split("~");
        subData.startTime = time[0].trim();
        subData.endTime = time[1].trim();
      }
    } else if (
      this.queryType == "ma" ||
      this.queryType == "zc" ||
      this.queryType == "ck"
    ) {
      //如果查询类型为ma值到期，资产，出库，则起始日期显示
      subData.startTime = $("#test2").val();
      subData.endTime = $("#test3").val();

      if (!!subData.startTime && !!subData.endTime) {
        let time1 = new Date(subData.startTime).getTime(),
          time2 = new Date(subData.endTime).getTime();
        if (time1 - time2 > 0) {
          toastr["warning"]("开始日期不得大于结束日期");
          return false;
        }
      }
    }
    //将多余的键给删除
    delete subData["condition"];
    delete subData["value"];
    delete subData["status"];

    //对queryType进行分类
    if (
      this.selectType == "Check_query" ||
      this.selectType == "Equipment_expires"
    ) {
      //核对查询和设备到期查询
      subData.queryType = this.queryType;
      if (this.queryType == "rk") {
        //将多余的键给删除
        delete subData["startTime"];
        delete subData["endTime"];
        //增加新的参数并赋值
        subData["condition"] = this.condition;
        subData["value"] = this.rkValue;
      }
    } else if (this.selectType == "Equipment_health_status") {
      //健康查询
      subData.queryType = "jk";
      delete subData["startTime"];
      delete subData["endTime"];
      subData["status"] = this.equipStatus;
    } else if (this.type == "Device_in_and_out") {
      //设备出入库
      subData.queryType = "";
    }

    this.loadingList = "loading";
    //进行分类查询
    //如果不为出入库视图
    if (this.type !== "Device_in_and_out") {
      this.getNoreportsView(subData);
    } else {
      //进入报表视图查询
      this.getreportTableView(subData);
    }
  }

  //获取出入库视图
  getreportTableView(subData: Object) {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "consumeGraph/entryExitStatistics.do",
      data: subData,
      success: function (data: any) {
        if (data.code == "000000") {
          //如果返回的结果集不为空则执行以下操作
          if (!!data.data) {
            //InstanceAttribute为table的表头
            self.InstanceAttribute.push({ attributesName: "设备类型" });
            //先获取到结果的keys的集合
            let firstHeader = Object.keys(data.data);
            //对得到的对象第一个子对象进行表头的合并
            Object.keys(data.data[firstHeader[0]]).map((item) => {
              self.InstanceAttribute.push({ attributesName: item });
            });
            //对tbody的元素进行合并
            firstHeader.map((item) => {
              let newItem = {
                设备类型: "",
              };
              newItem["设备类型"] = item;

              Object.assign(newItem, data.data[item]);
              self.detailRelationListArray.push(newItem);
            });

            self.detailRelationListArrayShow =
              self.detailRelationListArray.slice(0, 10);
            self.totalNumber = self.detailRelationListArray.length;
            self.totalPage = Math.ceil(self.totalNumber / self.pageSize);
            self.loadingList = "loadingSuccess";
          } else {
            toastr["warning"]("搜索结果为空");
          }
        } else {
          self.loadingList = "loadingSuccess";
          // self.selectPage =1
          self.totalNumber = 0;
          self.totalPage = 0;
          toastr["warning"](data.message);
        }
      },
      dataType: "json",
    });
  }
  //获取非出入库报表视图
  getNoreportsView(subData: Object) {
    let self = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "consumeGraph/reportQuery.do",
      data: subData,
      success: function (data: any) {
        if (data.code == "000000") {
          // this.delayShow = true;

          if (!!data.data.resultSet && data.data.resultSet.length > 0) {
            self.getOwnColunm(
              data.data.resultSet[0].moduleID,
              () => {
                //获取到模型管理的自定义的表头
                //如果取到的结果集长度大于0
                //取第一个元素的所有键值作为table的表头
                Object.keys(data.data.resultSet[0]).map((item, index) => {
                  //模型管理的表头是否包含

                  let flag = self.modueleListArray.filter((subItem) => {
                    return subItem.ralaModuleName == item;
                  });
                  //如果不包含，则将其push到可拖拽table内
                  if (flag.length == 0) {
                    self.InstanceAttribute.push({ attributesName: item });
                  }
                });
              },
              "other"
            );
            //保存原始取得数据源
            self.detailRelationListArray = data.data.resultSet;
            //进行首次分页切割
            self.detailRelationListArrayShow =
              self.detailRelationListArray.slice(0, self.pageSize);
            //获取总条数
            self.totalNumber = self.detailRelationListArray.length;
            //获取总页数，向上进1，采用math.ceil
            self.totalPage = Math.ceil(self.totalNumber / self.pageSize);
          } else {
            toastr["warning"]("搜索结果不存在");
          }
          self.loadingList = "loadingSuccess";
        } else {
          self.loadingList = "loadingSuccess";
          self.totalNumber = 0;
          self.totalPage = 0;
          toastr["warning"](data.message);
        }
      },
      dataType: "json",
    });
  }
  //获取模型自定义属性排列列
  getOwnColunm(moduleID: number, fn: Function, type: string) {
    let self = this;
    let subData = {
      moduleID: moduleID,
      includeDisabed: true,
    };
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "moduleAttributes/getAttributesList.do",
      data: subData,
      success: function (data: any) {
        let subData = {
          attributesID: "",
        };

        if (data.code == "000000") {
          if (type == "other") {
            //除序号默认第一列固定
            self.fixedColumnIndex.push(data.data[0].attributesName);
            if (self.selectType == "Equipment_health_status") {
              //健康状态
              self.fixedColumnIndex.push("健康状态");
            } else {
              if (self.queryType == "ma") {
                //服务器-MA到期告警
                self.fixedColumnIndex.push("MA到期时间");
              } else if (self.queryType == "rk") {
                //入库查询
                self.fixedColumnIndex.push("入库变更单号");
              } else if (self.queryType == "zc") {
                //资产编号
                self.fixedColumnIndex.push("资产编号");
                self.fixedColumnIndex.push("入库日期");
              } else if (self.queryType == "ck") {
                //出库单号
                self.fixedColumnIndex.push("出库变更单号");
                self.fixedColumnIndex.push("出库日期");
              }
            }

            data.data.map((item: any, index: any) => {
              self.modueleListArray.push({
                ralaModuleName: item.attributesName,
              });

              // if(index>fixedColumnCount){
              //    self.InstanceAttribute.push({attributesName:item.attributesName})
              // }else{

              self.relationshipModuleName.push({
                ralaModuleName: item.attributesName,
              });
              // }
            });

            fn();
          } else if (type == "health") {
            for (let i of data.data) {
              if (i.attributesName == "健康状态") {
                subData.attributesID = i.attributesID;
                break;
              }
            }
            self.getAttributeList(subData);
          }
        }
      },
      dataType: "json",
    });
  }

  enter(n: string) {}

  dragoverRow(ind: number) {
    event.preventDefault();
  }
  //拖动

  dragRela(ind: number) {
    //起
    this.curRowID = ind;
  }
  dropRela(ind: number) {
    //落
    console.log("drop" + ind);
    //落下时先移除原本行
    let curRow = this.InstanceAttribute.splice(this.curRowID, 1);
    // //再把原本行插入新的位置
    this.InstanceAttribute.splice(ind, 0, curRow[0]);
  }

  // fixedColumn(index: number) {
  //     let ind = this.fixedColumnIndex.indexOf(index)
  //     if (ind > -1) {
  //         this.fixedColumnIndex.splice(ind, 1)
  //     } else {
  //         if (this.fixedColumnIndex.length < this.fixedColumnCount) {
  //             this.fixedColumnIndex.push(index)
  //         } else {
  //             this.fixedColumnIndex.splice(this.fixedColumnCount - 1, 1, index)
  //         }
  //     }
  // }

  fixedColumn(indexStr: any) {
    let ind = this.fixedColumnIndex.indexOf(indexStr);
    if (ind > -1) {
      this.fixedColumnIndex.splice(ind, 1);
    } else {
      if (this.fixedColumnIndex.length < this.fixedColumnCount) {
        this.fixedColumnIndex.push(indexStr);
      } else {
        this.fixedColumnIndex.splice(this.fixedColumnCount - 1, 1, indexStr);
      }
    }
    console.log(this.fixedColumnIndex);
  }
  sortCol: boolean = false;
  sort(name: string, f?: number) {
    // this.sortCol = !this.sortCol
    // if (!f) {
    //     this.detailRelationListArray.sort((a, b): any => {
    //         if (this.sortCol) {
    //             return a[name].localeCompare(b[name])
    //         } else {
    //             return b[name].localeCompare(a[name])
    //         }
    //     })
    // } else {
    //     this.detailRelationListArray.sort((a, b): any => {
    //         if (this.sortCol) {
    //             return a[name]['InstanceName'].localeCompare(b[name]['InstanceName'])
    //         } else {
    //             return b[name]['InstanceName'].localeCompare(a[name]['InstanceName'])
    //         }
    //     })
    // }
  }

  add: boolean = false; //treu为展开， false为折叠
  section: any = {};
  folder(str: string, i: number) {
    if (str == "all") {
      let flag = true;
      this.add = !this.add;
      flag = this.add;
      this.detailRelationListArray.forEach((val, ind) => {
        this.section[ind] = flag;
      });
    } else {
      this.section[i] = !this.section[i];
      let tag = true;
      for (var key in this.section) {
        tag = false;
        if (this.section[key]) {
          tag = true;
        }
      }
      if (tag) {
        this.add = true;
      }
    }
  }
  // 设备到期change函数
  getCheckquery() {
    if (
      this.queryType == "ma" ||
      this.queryType == "zc" ||
      this.queryType == "ck"
    ) {
      setTimeout(() => {
        console.log($("#test2"));
        laydate.render({
          elem: "#test2",
          theme: "#3A88FF",
          value: "",
        });
        laydate.render({
          elem: "#test3",
          theme: "#3A88FF",
          value: "",
        });
      }, 100);
    }
  }

  //报表类型变化参数
  getCompreheniveType() {
    if (this.selectType == "Equipment_health_status") {
      this.getOwnColunm(82, () => {}, "health");
    }
  }
  //获取健康状态
  getAttributeList(subData: Object) {
    let self = this;
    this.equipStatusArray = [];
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "moduleAttributes/getAttributesOption.do",
      data: subData,
      success: function (data: any) {
        if (data.code == "000000") {
          self.equipStatusArray = [];
          let listArray = data.data[0].Value.split(",");

          listArray.map((item: any) => {
            let subItem = {
              label: "",
              value: "",
            };
            subItem.label = item;
            subItem.value = item;
            self.equipStatusArray.push(subItem);
          });
        }
      },
      dataType: "json",
    });
  }
  //导出excle
  exportToexcle() {
    swal(
      {
        title: "确认导出",
        text: "选择是否导出文件",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        closeOnConfirm: true,
        closeOnCancel: true,
      },
      (isConfirm: any) => {
        if (isConfirm) {
          let excelTable: Array<any> = [];

          for (let i of this.detailRelationListArray) {
            let excelRow: Object = {};
            //module name message
            for (let k of this.relationshipModuleName) {
              excelRow[k.ralaModuleName] = i[k.ralaModuleName];
            }
            //instance message
            for (let j of this.InstanceAttribute) {
              excelRow[j.attributesName] = i[j.attributesName];
            }
            excelTable.push(excelRow);
          }
          //console.log('array',this.detailRelationListArray);
          this.jsonToSheet(excelTable, "excel.xls");
          excelTable = [];
        }
      }
    );
  }
  //json转excel方法
  jsonToSheet(json: any[], filename: string): void {
    //gengerate worksheet
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
    //generate workbook and worhsheet
    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    //save file
    XLSX.writeFile(workbook, filename);
  }

  pageChange(val: number) {
    this.selectPage = val;
    if (val == 1) {
      //分页查询
      this.detailRelationListArrayShow = this.detailRelationListArray.slice(
        0,
        this.pageSize
      );
    } else {
      //进行分页切割
      let prev = this.pageSize * (val - 1),
        next = this.pageSize * val;
      this.detailRelationListArrayShow = [];
      this.detailRelationListArrayShow = this.detailRelationListArray.slice(
        prev,
        next
      );
    }
  }
  goBack() {
    this.back.emit("");
  }
  //判断是否为英文
  isEn(str: string) {
    return new RegExp("^[a-zA-Z]+$").test(str);
  }
  formatDuring(mss: any) {
    let hours = Math.floor(mss / (60 * 60));
    let minutes = Math.floor((mss % (60 * 60)) / 60);
    let sec = Math.floor((mss % (60 * 60)) % 60);
    return hours + "小时" + minutes + "分钟" + sec + "秒";
  }
}
