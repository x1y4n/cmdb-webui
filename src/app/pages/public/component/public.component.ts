import { Component, OnInit, Injectable } from "@angular/core";
import { CmdbService } from "../../../core/service/cmdb-service.service";
import { Observable } from "rxjs/Observable";
import { Router, ActivatedRoute } from "@angular/router";
import { TimelineComponent } from "../../../core/timeline/component/timeline.component";
import * as XLSX from "xlsx";
import * as FileSaver from "file-saver";
declare var toastr: any;
declare var $: any;
declare var swal: any;
declare var layer: any;
declare var config: any;

@Component({
  selector: "public",
  templateUrl: "./../view/public.component.html",
  styleUrls: ["../view/style.css"],
})
@Injectable()
export class PublicComponent implements OnInit {
  //页面的高度自适应
  pageHeight: number;
  tabHeight: number;
  tabInfos: number;
  exlName: string;
  // 查询关键字
  keyword: string = "";
  moduleName: string = "";
  showbackbtn: boolean = true;
  // 结果
  result: Array<any> = [];
  htmlTxt: string = '<span style="color:red">hahah</span>';

  // 分页
  total: number = 1;
  pageSize: number = 10;
  selectPage: number = 1;
  bfselectPage: number = 1;
  attrList: any = [];
  attrList2: any = [];
  dataSetAll: any = []
  dataSet: any = [];
  loadingData = false;
  _allChecked = false;
  _indeterminate = false;
  isAll = false
  // 导出时关系多选
  allRelaChecked = false;
  RelaIndeterminate = false;
  checkRela: any = []; // 导出时多选关系
  //时间轴数据
  timelineData: Array<any> = [];

  // 当前实例
  curIns: string = "";
  modalList: any[] = [];
  ids: any[] = [];
  wait: any;
  moduleNumber: any = [];

  globalSearch: any;

  tipList: any = {
    主机: "包含所属系统、运维负责人等信息",
    服务器: "包含序列号、机柜、U数等信息",
  };

  constructor(
    private CmdbService: CmdbService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.pageHeight = document.documentElement.clientHeight - 105;
    this.tabHeight = document.documentElement.clientHeight - 145;
    this.globalSearch = document.body.offsetWidth - 270;
    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 105;
        this.tabHeight = document.documentElement.clientHeight - 145;

        this.globalSearch = document.body.offsetWidth - 270;
        // console.log(this.pageHeight);
      });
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
    this.showbackbtn = true;
    this.route.queryParams.subscribe((item: any) => {
      this.keyword = item.keywords;
      if (item.moduletype == "全部分类") {
        this.moduleName = "";
        this.queryES();
      } else {
        this.showbackbtn = false;
        this.moduleName = item.moduletype;
        this.loadingData = true;
        this.queryES(item.moduletype);
      }
    });
  }
  exportLoading: number = 0;
  // 导出时关系多选
  // exportModule() {
  //   var that = this;
  //   that.getModuleRalationshipList();
  //   that.checkRela.forEach((item: any) => (item.checked = false));
  //   that.allRelaChecked = false;
  //   that.RelaIndeterminate = false;
  //   layer.open({
  //     type: 1,
  //     title: "确认导出实例",
  //     area: ["420px", "320px"],
  //     shade: 0,
  //     offset: "auto",
  //     content: $(`#checkcheck`),
  //     btn: ["导出全部", "导出当前页", "导出所选"],
  //     btnAlign: "c",
  //     yes: function () {
  //       layer.closeAll();
  //       that.resposeExportInstance("all");
  //     },
  //     btn2: function () {
  //       layer.closeAll();
  //       that.resposeExportInstance("sec");
  //     },
  //     btn3: function () {
  //       layer.closeAll();
  //       that.resposeExportInstance("select");
  //     },
  //     end: function () {
  //       $("#checkcheck").css({ display: "none" });
  //     },
  //     zIndex: layer.zIndex,
  //     success: function (layero: any) {
  //       layer.setTop(layero);
  //     },
  //   });
  // }
  exportModule() {
     // 导出文件
     let final: any = []
     this.dataSetAll.forEach((item: any) => {
         if (item.checked) {
            //  final.push({ 'IP': item.ip, '主机名': item['主机名'], '状态': item['状态'], '产品序列号': item['产品序列号'], '机柜编号': item['机柜编号'], '机柜坐标': item['内部坐标'], 'U数': item['U数'], '交换机': item['交换机'], '带外IP': item['带外IP'], '所属服务器名': item['所属服务器'], '所属应用系统': item['所属应用系统'], '运维负责人': item['运维负责人'] })
            delete item.checked
            final.push(item)
         }
     })
     if (final.length === 0) {
         toastr["warning"]("请选择导出内容");
         return
     }
     const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(final);
     const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
     const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
     //这里类型如果不正确，下载出来的可能是类似xml文件的东西或者是类似二进制的东西等
     this.saveAsExcelFile(excelBuffer, this.moduleName);
  }
  saveAsExcelFile(buffer: any, fileName: string) {
    const data: Blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
    });
    FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + '.xls');
    this.queryES(this.moduleName);
    // 如果写成.xlsx,可能不能打开下载的文件，这可能与Excel版本有关
  }
  tableN: string;
  resposeExportInstance(allOrCurrent: string) {
    let selmtID = [];
    if (allOrCurrent == "select") {
      let arr: Array<any> = [];
      for (let datas of this.dataSet) {
        if (datas.checked) {
          arr.push(datas.ID);
        }
      }
      selmtID = arr;
      if (selmtID.length == 0) {
        toastr["warning"]("未选择实例", "导出实例");
        return;
      }
    }
    let that = this;
    that.exportLoading = 1;
    let url, data;
    url = config.webServer + "instance/exportInstance.do";
    this.tableN = "实例";

    var checkedrela = [];
    for (let ch of that.checkRela) {
      if (ch.checked) {
        checkedrela.push(ch.ralationshipID);
      }
    }
    let fromn = this.pageSize * (this.selectPage - 1);

    if (allOrCurrent == "all") {
      data = "&moduleID=" + this.tabInfos;
    } else {
      data =
        "&moduleID=" +
        this.tabInfos +
        "&from=" +
        fromn +
        "&size=" +
        this.pageSize;
    }
    data +=
      "&keyword=" +
      this.keyword +
      "&isEsExport=true" +
      "&sort=" +
      this.sortName +
      "&sortWay=" +
      this.sortValue;

    if (allOrCurrent == "select") {
      data += "&instanceIDs=" + JSON.stringify(selmtID);
    }
    if (checkedrela.length > 0) {
      data += "&needRelationship=true" + "&relationshipIDs=" + checkedrela;
    } else {
      data += "&needRelationship=" + "&relationshipIDs=" + checkedrela;
    }
    if (this.status && this.status.length > 0) {
      data += "&status=" + this.status.toString();
    }
    if (this.isVirtual && this.isVirtual.length > 0) {
      data += "&isVirtual=" + this.isVirtual.toString();
    }
    if (this.deploy && this.deploy.length > 0) {
      data += "&deploy=" + this.deploy.toString();
    }
    if (this.positionStatus && this.positionStatus.length > 0) {
      data += "&positionStatus=" + this.positionStatus.toString();
    }

    var xhr = new XMLHttpRequest();
    xhr.open("post", url, true);

    xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhr.responseType = "blob"; // 返回类型blob
    xhr.withCredentials = true;
    xhr.send(data);

    xhr.onreadystatechange = function () {
      if (xhr.readyState == 4 && xhr.status == 200) {
        var blob = xhr.response;
        var fileName = that.exlName + that.tableN + ".xls";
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
        if (allOrCurrent == "all") {
          toastr["success"]("成功导出全部实例", "导出实例");
        } else {
          toastr["success"]("成功导出当页实例", "导出实例");
        }
      }
    };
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
  getModuleRalationshipList() {
    this.checkRela = [];
    this.allRelaChecked = false;
    this.RelaIndeterminate = false;
    let url =
      "ralationship/getModuleRalationshipList.do?selectedModuleID=" +
      this.tabInfos;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        for (let temp of data.data) {
          this.checkRela.push({
            ralationshipModule: temp.ralationshipModule,
            ralationshipID: temp.ralationshipID,
            checked: false,
          });
        }
      }
    });
  }

  // 新全局查询部分
  refreshStatus(): void {
    // if (this.dataSet.length === 0) {
    //   this._allChecked = false;
    //   this._indeterminate = false;
    //   return;
    // }
    // const allChecked = this.dataSet.every(
    //   (value: any) => value.checked === true
    // );
    // const allUnChecked = this.dataSet.every((value: any) => !value.checked);
    // this._allChecked = allChecked;
    // this._indeterminate = !allChecked && !allUnChecked;
    let allChecked = false
    let allUnChecked = false
    let hasChecked = false
    allChecked = this.dataSetAll.length > 0 && this.dataSet.every((value: any) => value.checked === true);
    allUnChecked = this.dataSet.every((value: any) => !value.checked);
    hasChecked = this.dataSetAll.some((value: any) => value.checked === true)
    this._allChecked = allChecked;
    this._indeterminate = (!allChecked) && (!allUnChecked) || (!allChecked) && hasChecked
  }
  // 全选所有页
  seleceAllPage() {
    this.isAll = !this.isAll
    this._allChecked = this.isAll
    this.dataSetAll.forEach((data: any) => data.checked = this.isAll);
  }

  _checkAll(value: boolean): void {
    this.dataSet.forEach((data: any) => (data.checked = value));
    this.refreshStatus();
  }

  showLayer(row: any) {
    var that = this;
    let temp = {
      title: that.insAttrData["名称"],
      Id: row.ID,
      newModInsFlag: 1,
      ip: that.moduleName == "主机" ? row.IP : "",
      allRelaGroup: that.allRelaGroup,
      attrGroup: that.attrGroup,
      nextAttrData: that.nextAttrData,
      insAttrData: that.insAttrData,
      InsRela: that.InsRela,
      timelineData: that.timelineData,
      isFade: true,
      isLoadingFinish: false,
    };
    var mlength = that.modalList.length;
    that.ids.push(row.ID);
    that.modalList.push(temp);
    setTimeout(() => {
      layer.open({
        type: 1,
        title: [
          temp.title,
          "text-align: center;font-size: 18px;font-weight: 600;",
        ],
        area: ["1150px", "650px"],
        shade: 0,
        maxmin: true,
        moveOut: true,
        offset: "auto",
        content: $(`#${row.ID}`),
        zIndex: layer.zIndex,
        success: function (layero: any) {
          layer.setTop(layero);
          layer.close(that.wait);
        },
        end: function () {
          //右上角关闭回调
          that.modalList.splice(mlength, 1);
          that.ids.splice(that.ids.indexOf(row.ID), 1);
        },
      });
    }, 1);
  }

  chooseModule(name: string) {
    this.moduleName = name || "";
    this.exlName = name || "";
    this._allChecked = false;
    this._indeterminate = false;
    this.selectPage = 1;
    this.bfselectPage = 1;
    this.loadingData = true;
    this.sortkey1 = "";
    this.sortkey = [];
    this.sortName = "";
    this.sortValue = "";
    this.queryES(name);
  }
  // 错误反馈
  isFeedBack = false;
  attributeValueIncorrect = false;
  relationshipIncorrect = false;
  feedbackip: any = "";
  feedbackinsid: any = "";
  errorFeedBack(ip: any, insid: any) {
    this.attributeValueIncorrect = false;
    this.relationshipIncorrect = false;
    this.feedbackip = ip;
    this.feedbackinsid = insid;
    this.isFeedBack = true;
  }
  feedBackCancel() {
    this.isFeedBack = false;
  }

  feedBackOk() {
    let that = this;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "dataFeedback/add.do",
      data: {
        attributeValueIncorrect: that.attributeValueIncorrect,
        relationshipIncorrect: that.relationshipIncorrect,
        hostIP: that.feedbackip,
        moduleID: that.tabInfos,
        moduleInstanceID: that.feedbackinsid,
      },
      success: function (data: any) {
        if (data.code == "000000") {
          that.isFeedBack = false;
          toastr["success"]("错误反馈成功", "提示：");
        } else {
          toastr["warning"](data.message);
        }
      },
      dataType: "json",
    });
  }
  isReset: boolean = false;
  // showConfimModal(isreset: boolean): void {
  //   let ngthis = this;
  //   let arr: Array<any> = [];
  //   for (let datas of this.dataSet) {
  //     if (datas.checked) {
  //       arr.push(datas.ID);
  //     }
  //   }
  //   this.isReset = isreset;
  //   if (arr.length > 0) {
  //     swal({
  //       title: '翻页会清空本页勾选项',
  //       text: "是否确定翻页？",
  //       type: "warning",
  //       showCancelButton: true,
  //       confirmButtonClass: "btn-danger",
  //       confirmButtonText: "确定",
  //       cancelButtonText: "取消",
  //       closeOnConfirm: true,
  //       closeOnCancel: true
  //   }, function (isConfirm: any) {
  //       if (isConfirm) {
  //         ngthis.bfselectPage = ngthis.selectPage
  //         ngthis.searchData();
  //       }else{
  //         ngthis.selectPage = ngthis.bfselectPage
  //       }
  //   })
  //   } else {
  //     ngthis.bfselectPage = ngthis.selectPage
  //     this.searchData();
  //   }
  // }
  searchData(): void {
    this._allChecked = false;
    this._indeterminate = false;
    if (this.isReset) {
      this.selectPage = 1;
      this.bfselectPage = 1
    }
    this.loadingData = true;
    this.queryES(this.moduleName);
  }
  shownodata: boolean = false;

  sortName: any = "";
  sortValue: any = "";
  isVirtual: any = "";
  status: any = "";
  deploy: any = "";
  positionStatus: any = "";
  searchvalue: any = "";
  filterAttrList = ["状态", "部署环境", "是否为虚拟机"];
  filterList1: Array<any> = [
    { text: "运行中", value: "运行中" },
    { text: "已关机", value: "已关机" },
    { text: "已下架", value: "已下架" },
  ];
  filterList2: Array<any> = [
    { text: "是", value: "是" },
    { text: "否", value: "否" },
  ];
  filterList3: Array<any> = [
    { text: "生产", value: "生产" },
    { text: "仿真", value: "仿真" },
    { text: "测试", value: "测试" },
    { text: "灾备", value: "灾备" },
  ];
  filterList4: Array<any> = [
    { text: "库房", value: "库房" },
    { text: "机房", value: "机房" },
    { text: "在外", value: "在外" },
  ];
  sortkey1: any = "";
  sortkey: Array<any> = [];
  sort(attr: any, index: any, sort: any): void {
    this.sortkey = [];
    this.sortkey[index] = sort;

    if (index !== -1) {
      this.sortkey1 = "";
    }
    if (sort) {
      this.sortName = attr;
      this.sortValue = sort == "descend" ? "DESC" : "ASC";
    } else {
      this.sortName = "";
      this.sortValue = "";
    }
    this._allChecked = false;
    this._indeterminate = false;
    this.selectPage = 1;
    this.bfselectPage = 1
    this.loadingData = true;

    this.queryES(this.moduleName);
  }

  filter(searchvalue: any, attr: string): void {
    switch (attr) {
      case "状态":
        this.status = searchvalue;
        break;
      case "是否为虚拟机":
        this.isVirtual = searchvalue;
        break;
      case "部署环境":
        this.deploy = searchvalue;
        break;
      case "位置状态":
        this.positionStatus = searchvalue;
        break;
      default:
    }
    this._allChecked = false;
    this._indeterminate = false;
    this.selectPage = 1;
    this.bfselectPage = 1
    this.loadingData = true;
    this.queryES(this.moduleName);
  }
  showFilter(attr: string) {
    return (
      (this.moduleName == "主机" && this.filterAttrList.indexOf(attr) > -1) ||
      (this.moduleName == "服务器" && attr == "位置状态")
    );
  }
  getFilterList(attr: string) {
    switch (attr) {
      case "状态":
        return this.filterList1;
      case "是否为虚拟机":
        return this.filterList2;
      case "部署环境":
        return this.filterList3;
      case "位置状态":
        return this.filterList4;
      default:
        return [];
    }
  }
  // 全局搜索查询
  queryES(muduleName?: string) {
    let fromn = this.pageSize * (this.selectPage - 1);
    this.shownodata = false;
    muduleName = muduleName || "";
    let url = "es/globalSearch.do";
    let params =
      "keyword=" +
      this.keyword +
      // "&from=" +
      // fromn +
      // "&size=" +
      // this.pageSize +
      "&moduleName=" +
      muduleName +
      "&sort=" +
      this.sortName +
      "&sortWay=" +
      this.sortValue;
    if (this.status && this.status.length > 0) {
      params += "&status=" + this.status.toString();
    }
    if (this.isVirtual && this.isVirtual.length > 0) {
      params += "&isVirtual=" + this.isVirtual.toString();
    }
    if (this.deploy && this.deploy.length > 0) {
      params += "&deploy=" + this.deploy.toString();
    }
    if (this.positionStatus && this.positionStatus.length > 0) {
      params += "&positionStatus=" + this.positionStatus.toString();
    }
    this.CmdbService.postDataByFullUrl(url, params).subscribe((data) => {
      if (data.code == "000000") {
        if (!muduleName) {
          this.moduleNumber = this.transformData(data.data);
          if (this.moduleNumber.length == 0) {
            this.shownodata = true;
          }
          if (this.moduleNumber.length == 1) {
            this.showbackbtn = false;
            this.moduleName = this.moduleNumber[0].moduleName;
            this.loadingData = true;
            this.sortkey1 = "";
            this.sortkey = [];
            this.sortName = "";
            this.sortValue = "";
            this.queryES(this.moduleName);
          }
        } else {
          this.dataSetAll = data.data.resultSet;
          this.initTableData(true)
          this.isAll = false
          this.tabInfos = data.data.resultSet[0]
            ? data.data.resultSet[0].moduleID
            : "";
          this.attrList = data.data.attributes.split(",");
          this.attrList2 = this.attrList.slice(1);
          this.loadingData = false;
          this.total = data.data.resultCount;
        }
      } else {
        this.loadingData = false;
        toastr["warning"](data.message);
      }
    });
  }
  initTableData(reset: boolean = false): void {
    if (reset) {
      this.selectPage = 1;
    }
    this.dataSet = this.dataSetAll.slice(this.pageSize * (this.selectPage - 1), this.pageSize * this.selectPage)
    this.refreshStatus()
  }


  allCount: number = 0;

  //统计全部的实例数
  transformData(obj: any) {
    if (obj && obj.length > 0) {
      let transfoemedData = [];
      let all = 0;
      for (let key of obj) {
        if (Object.keys(key)[0]) {
          all += Number(key[Object.keys(key)[0]]);
          transfoemedData.push({
            moduleName: Object.keys(key)[0],
            moduleCount: key[Object.keys(key)[0]],
          });
        }
      }
      this.allCount = all;
      return transfoemedData;
    } else {
      return [];
    }
  }

  //将返回的实例数据进行过滤，去掉不需要的信息
  filterData() {
    let reg = /^[a-zA-Z]+$/;
  }

  //点进去
  //第一次双击row子发送的id ModuleInstanceID ModuleName
  ind: number = 0;
  newModInsFlag: number = 1;
  insAttrData: any = [];
  nextAttrData: any = [];
  isMaintain: any;
  attrGroup: Array<any> = [];
  allRelaGroup: any;
  saveAllResult: Array<any> = [];
  InsRela: Array<any> = [];
  selRowName: string = "";
  selRow: any = {};
  saveName: Array<any> = [];
  async showDetail(row: any) {
    if (this.ids.indexOf(row.ID) != -1) {
      return;
    }
    this.wait = layer.open({
      type: 3,
      time: 5000,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    let that = this;
    that.ind = 0;
    that.newModInsFlag = 1;
    that.selRow = row;
    that.isMaintain = row.isUsable;
    that.saveAllResult[that.ind] = {};
    that.saveAllResult[that.ind] = {
      insAttrData: "",
      attrData: "",
      InsRela: "",
      timelineData: "",
      allRelaGroup: "",
    };
    let url =
      "instance/queryInstance.do?moduleID=" +
      row.moduleID +
      "&pageSize=99999&pageNum=1&instanceID=" +
      row.ID;
    that.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data.code == "000000") {
        if (data.data.resultSet.length !== 0) {
          that.selRowName = data.data.resultSet[0]["名称"];
          that.insAttrData = data.data.resultSet[0];
          that.getAttrGroup();
          //把结果保存
          that.saveAllResult[that.ind]["insAttrData"] = that.insAttrData;
          that.saveAllResult[that.ind]["attrData"] = that.getAttrData(
            row.moduleID
          );
          that.saveAllResult[that.ind]["allRelaGroup"] = that.getAllRelaGroup(
            row.moduleID
          );
          that.saveAllResult[that.ind]["timelineData"] = that.getTimeLineData(
            row.moduleID,
            row.ID
          );
          that.saveName.push(that.selRowName);
          // this.insDetail.dialog("open")
          setTimeout(() => {
            that.showLayer(row);
          }, 1000);
        } else {
          toastr["error"]("当前实例不存在", "提示：");
          layer.close(that.wait);
        }
      }
    });
    let tempins = await this.getInsRela(
      row.moduleID,
      row.ID,
      row["是否为虚拟机"]
    );
    this.saveAllResult[this.ind]["InsRela"] = tempins;
    setTimeout(() => {
      for (let temp of this.modalList) {
        if (temp.Id == row.ID) {
          temp["InsRela"] = tempins;
          temp["isLoadingFinish"] = true;
        }
      }
    }, 1000);
  }

  //获取模型下数据
  getAttrData(moduleID: any) {
    let arr = this.saveAllResult;
    let ind = this.ind;
    let url = "moduleAttributes/getAttributesList.do?moduleID=" + moduleID;
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        this.nextAttrData = data.data;
        arr[ind]["nextAttrData"] = this.nextAttrData;
        this.saveAllResult = arr;
        // return data.data
      }
    });
    // this.data = data['data'];
  }

  //获取模型属性分组
  getAttrGroup() {
    let url = "attributesGroup/getAttributesGroup.do";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        this.attrGroup = data["data"];
      } else {
        toastr["error"](data["message"], "提示：");
      }
    });
  }

  //获取所有关系分组 带moduleid则只返回关系组下有CI的组
  getAllRelaGroup(moduleID?: string) {
    let ind = this.ind;
    let arr = this.saveAllResult;
    let url = "";
    if (moduleID && moduleID != undefined) {
      url =
        "ralationshipGroup/getRalationshipGroupList.do?moduleID=" + moduleID;
    } else {
      url = "ralationshipGroup/getRalationshipGroupList.do";
    }
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        this.allRelaGroup = data.data;
        arr[ind]["allRelaGroup"] = this.allRelaGroup;
        this.saveAllResult = arr;
        // return data['data']
      }
    });
  }

  //获取当前模型全部CI关系

  getInsRela(moduleID: string, insID: string, isVir: string) {
    return new Promise((resolve) => {
      let arr = this.saveAllResult;
      let ind = this.ind;
      let url =
        "instance/resourceGetRelationshipedInstance.do?moduleID=" +
        moduleID +
        "&instanceID=" +
        insID +
        "&isVirtual=" +
        isVir;
      this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
        if (data.code == "000000") {
          let insRela = data.data;

          for (let inss of data.data) {
            if (inss.instance.length > 0) {
              let arr = [];
              for (let i = 0; i < inss.instance.length; i++) {
                if (inss.instance[i].private_selected) {
                  arr.push(inss.instance[i]);
                }
              }
              inss.instance = arr;
            }
          }
          for (let ins of insRela) {
            //获取该CI的所有模型属性名
            let url2 =
              "moduleAttributes/getAttributesList.do?moduleID=" +
              ins.ralationshipModuleID;
            this.CmdbService.getDataByFullUrl(url2).subscribe((datas) => {
              if (datas.code == "000000") {
                ins.thData = [];

                for (let attrName of datas.data) {
                  ins.thData.push({
                    name: attrName.attributesName,
                    value: attrName.attributesName,
                  });
                }
                this.InsRela = insRela;
                arr[ind]["InsRela"] = this.InsRela;
                resolve(this.InsRela);
                this.saveAllResult = arr;
                return this.InsRela;
              }
            });
          }
        }
      });
    });
  }

  getStyle(name: string) {
    if (name === "名称") {
      return {
        "max-width": "fit-content",
      };
    } else {
      return {
        "max-width": "110px",
      };
    }
  }

  //动态时间轴
  fadeShow(modal: any) {
    modal.isFade = !modal.isFade;
  }

  //所选择的维护圈
  selMainID: string = "";

  //选择所属的维护圈子
  chooseGroup(id: string) {
    let url = "warehouse/setMaintainGroup.do?maintainGroupID=" + id;
    let params = "instanceID=" + this.selRow.InstanceID;
    this.CmdbService.postDataByFullUrl(url, params).subscribe((data) => {
      if (data["code"] == "000000") {
        swal("认领成功", "", "success");
        //提醒父组件重新发请求获取数据
        // this.mainMDiv = false
        this.selRow.InstanceID = "";
        this.selMainID = "";
        // this.getData()
        $("#rowDetail").modal("hide");
      } else {
        swal("认领失败", data.message, "error");
      }
    });
  }

  //获取时间轴数据
  getTimeLineData(moduleID: string, instanceID: string) {
    var curThis = this;
    let ind = curThis.ind;
    let arr = curThis.saveAllResult;
    let url =
      "warehouse/getRecord.do?moduleID=" +
      moduleID +
      "&instanceID=" +
      instanceID;
    curThis.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        // curThis.timelineData = data.data
        // arr[ind]['timelineData'] = this.timelineData
        // this.saveAllResult = arr

        let timelineDatas = data.data;
        curThis.timelineData = [];
        timelineDatas.forEach((item: any) => {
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
            };
            curThis.timelineData.push(T);
          } else {
            var fit = item.content
              .substring(item.content.indexOf(" "), item.content.indexOf("关"))
              .trim();
            // console.log(fit)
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
              };
              curThis.timelineData.push(L);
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
                    };
                    curThis.timelineData.push(T);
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
                };
                curThis.timelineData.push(T);
              }
            }
          }
        });

        arr[ind]["timelineData"] = curThis.timelineData;
        this.saveAllResult = arr;
        // return data.data
      }
    });
  }

  transformhighLight(res: Array<any>) {
    let tag = '<span style="color: red">' + this.keyword + "</span>";
    let re = new RegExp(this.keyword, "g");
    let blank;
    if (Array.isArray(res)) {
      for (let item of res) {
        for (let key of Object.keys(item)) {
          blank = item[key] ? item[key].toString() : "";
          if (
            blank.indexOf(this.keyword) > -1 &&
            key.toString() != "ID" &&
            key.toString() != "moduleID"
          ) {
            item[key] = blank.replace(re, tag);
          }
        }
      }
    }
    return res;
  }
}
