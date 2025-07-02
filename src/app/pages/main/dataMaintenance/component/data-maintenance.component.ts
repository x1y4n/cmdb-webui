import { Component, OnInit, AfterViewInit } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import { UploadFile } from "ng-zorro-antd";
import { set } from "lodash";
declare var $: any;
declare var swal: any;
declare var toastr: any;
declare var config: any;
declare var layer: any;
@Component({
  selector: "DataMaintenanceModule",
  templateUrl: "./../view/data-maintenance.component.html",
  styleUrls: ["./style.css"],
})
export class ModuleMainComponent implements OnInit, AfterViewInit {
  constructor(private CmdbService: CmdbService) {}
  //页面的高度自适应
  pageHeight: number;
  pageWeight: Number;

  doFlag: Number = Math.random();
  moduleID: number = 0; // 模块ID
  filter: any = {
    relaKeyword: "",
    ralationshipID: "",
  };
  // 表头
  columnList: Array<any> = [];
  dataList: any = [];

  exportLoading: number = 0; // 导出loading
  loading: boolean = false;
  total: number = 0;
  pageSize: number = 20;
  pageIndex: number = 1;

  allChecked: boolean = false;
  indeterminate: boolean = false;

  formData: any = {};
  editCopyList: any = []; // 编辑时的备份数据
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

    this.searchRoleModel();
  }

  ngAfterViewInit() {}
  init() {
    this.showData();
    this.getData();
    this.getModuleName();
    this.getModuleRalationshipList();
    this.getAllRelaGroup();
    this.getAttrGroup();
  }
  // 已选中行
  checkedList: Array<any> = [];
  refreshStatus(): void {
    const allChecked = this.dataList.every(
      (value: { checked: boolean }) => value.checked === true
    );
    const allUnChecked = this.dataList.every(
      (value: { checked: any }) => !value.checked
    );
    this.allChecked = allChecked;
    this.indeterminate = !allChecked && !allUnChecked;
    this.checkedList = this.dataList.filter((res: any) => res.checked);
  }
  checkAll(value: boolean): void {
    this.dataList.forEach(
      (data: { checked: boolean }) => (data.checked = value)
    );

    this.refreshStatus();
  }
  // 清除选中
  clearChecked(): void {
    this.allChecked = false;
    this.indeterminate = false;
    this.checkedList = [];
  }
  editindexs: Array<any> = [];
  // 批量编辑

  formSearchType = 0;
  // 高级搜索 1 / 批量编辑 2 / 修改 3
  search(type: number) {
    if (type !== 1 && this.checkedList.length === 0) {
      toastr["warning"]("请先勾选实例再修改", "提示：");
      return;
    }
    this.formData = {};
    if (type === this.formSearchType) {
      this.cancelSearch();
      return;
    }
    this.formSearchType = type;
  }
  cancelSearch() {
    this.formSearchType = 0;
    this.dataList = this.editCopyList; // 恢复编辑前数据
    // this.clearChecked();
  }
  // 获取表头
  showData() {
    let url = "moduleAttributes/getAttributesList.do?moduleID=" + this.moduleID;
    this.CmdbService.getDataByFullUrl(url).subscribe((datas) => {
      if (datas["code"] == "000000") {
        this.columnList = datas["data"];
        // console.log(
        //   this.columnList.map((item: any) => {
        //     return {
        //       attributesName: item.attributesName,
        //       instanceColumnName: item.instanceColumnName,
        //     };
        //   })
        // );
        this.getAlloptions();
      }
    });
  }
  searchData() {
    this.pageIndex = 1; // 重置页码
    this.getData();
  }
  chengePageIndex() {
    // console.log('123213',this.pageIndex)
    // if (this.formSearchType == 2 || this.formSearchType === 3) {
    // }

    this.getData();
  }
  //   排序
  order: String = "";
  orderBy: String = "";
  sortkey: any = {};
  hostSort(key: any, value: any): void {
    this.sortkey = {};
    this.sortkey[key] = value;
    this.filter.orderBy = value ? key : "";
    this.filter.order =
      value === "descend" ? "desc" : value === "ascend" ? "asc" : "";
    this.getData();
  }
  // 变成可编辑列表
  getEditList(list: any) {
    let editList: any = [];
    editList = list.map((item: any, index: any) => {
      let temp: any = { ...item, instanceID: item.ID };
      this.columnList.forEach((col: any) => {
        if (
          col["attributesType"] == "REFERENCE" &&
          col.DIC &&
          col.instanceColumnName
        ) {
          let current = col.DIC.find(
            (f: any) => f.Name === item[col.attributesName]
          );

          // if (index === 0) {
          //   console.log(col.instanceColumnName, current);
          // }
          if (current) {
            temp[col.instanceColumnName] = current.ID;
          } else {
            temp[col.instanceColumnName] = item[col.attributesName];
          }
        } else if (col.instanceColumnName) {
          temp[col.instanceColumnName] = item[col.attributesName];
        } else {
          // 如果没有instanceColumnName，则直接使用attributesName
          temp[col.attributesName] = item[col.attributesName];
        }
      });
      return temp;
    });
    return editList;
  }
  //   列表
  getData() {
    this.clearChecked();
    let self = this;
    let param = {
      moduleID: this.moduleID,
      pageNum: this.pageIndex,
      pageSize: this.pageSize,
      ...this.filter,
      advancedSearch: JSON.stringify(this.formData),
    };

    // [this.filter.ralationshipID==''?'':'']:this.filter.relaKeyword]
    if (!param.ralationshipID) {
      delete param.ralationshipID;
      param.keyword = this.filter.relaKeyword;
      delete param.relaKeyword;
    }
    let paramData = new FormData();
    Object.keys(param).forEach((key) => {
      paramData.append(key, (param as Record<string, any>)[key]);
    });
    let url = `instance/queryInstanceV3.do`;
    self.loading = true;
    self.CmdbService.postFileByFullUrl(url, paramData).subscribe((data) => {
      self.loading = false;
      if (data["code"] == "000000") {
        if (data.data.resultSet.length == 0) {
          toastr["warning"]("无匹配CI信息", "提示：");
        }
        let List = this.getEditList(data["data"]["resultSet"]);
        self.dataList = List;
        self.editCopyList = List;
        self.total = data["data"].rowCount;
        // this.curPage = data['data'].currPage
        // self.getInstanceCheckbox(data["data"]["resultSet"]);
      }
    });
    // self.clickedNum = 10000;
  }
  judgeIsarray(temp: any) {
    return Array.isArray(temp);
  }
  getTip(temp: any) {
    return temp
      .map((item: any) => {
        return item["名称"];
      })
      .join(",");
  }
  options: any = [];
  getAlloptions() {
    this.columnList.forEach((par) => {
      if (par.attributesType == "OPTION") {
        let url =
          "moduleAttributes/getAttributesOption.do?attributesID=" +
          par.attributesID;
        this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
          if (data["code"] == "000000") {
            let str = data["data"][0]["Value"];
            let arr1 = str.split(",");
            par["DIC"] = arr1;
          }
        });
      } else if (par.attributesType == "REFERENCE") {
        let url =
          "moduleAttributes/getAttributesReference.do?attributesID=" +
          par.attributesID;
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
            par["DIC"] = result;
          }
        });
      }
    });
  }

  //   删除
  deleteData() {
    let curThis = this;
    let ids: any = [];
    this.dataList.forEach((data: { checked: boolean; ID: any }) => {
      if (data.checked) {
        ids.push(data.ID);
      }
    });
    if (ids.length == 0) {
      toastr["error"]("请先勾选实例再删除", "提示：");
      return;
    }
    swal(
      {
        title: "确定删除此数据吗？",
        // text: "You will not be able to recover this imaginary file!",
        type: "warning",
        showCancelButton: true,
        confirmButtonClass: "btn-danger",
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        closeOnConfirm: false,
        closeOnCancel: true,
      },
      function (isConfirm: any) {
        if (isConfirm) {
          let url =
            "instance/deleteInstance.do?moduleID=" +
            curThis.moduleID +
            "&instanceID=" +
            ids.join() +
            "&isDeletable=" +
            true;
          curThis.CmdbService.postDataByFullUrl(url, { ids: ids }).subscribe(
            (data: { [x: string]: string; message: any }) => {
              if (data["code"] == "000000") {
                swal("删除成功", "", "success");
                curThis.getData();
              } else {
                swal("删除失败", data.message, "error");
              }
            }
          );
        } else {
          return;
        }
      }
    );
  }
  //   下载模板
  downLoadSimple() {
    //CI
    let url = "instance/downloadInstanceTemplate.do?moduleID=" + this.moduleID;
    window.open(config.webServer + url);
  }

  //   导入
  fileList: UploadFile[] = [];
  beforeUpload = (file: UploadFile): any => {
    this.fileList = [];
    if (file.name.indexOf(".xlsx") > 0 || file.name.indexOf(".xls") > 0) {
      this.fileList.push(file);
      this.handleUpload();
    } else {
      toastr["warning"]("请上传Excel文档！", "提示：");
    }
    return false;
  };
  handleUpload(): void {
    let file: any = this.fileList[0];
    let formData = new FormData();
    formData.append("file", file, file.name);
    // 开始上传

    let url = "instance/importInstance.do?moduleID=" + this.moduleID;
    this.CmdbService.postFileByFullUrl(url, formData).subscribe((data) => {
      if (data["code"] == "000000") {
        swal("上传成功", "", "success");
        this.getData();
      } else {
        swal("导入失败", data.message, "error");
      }
    });
  }

  checkRela: any = []; // 导出时多选关系
  // 导出时关系多选
  allRelaChecked = false;
  RelaIndeterminate = false;
  // 导出时关系多选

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
  // 导出
  async exportModule() {
    var that = this;

    // that.checkRela.forEach((item: any) => (item.checked = false));
    // that.allRelaChecked = false;
    // that.RelaIndeterminate = false;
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
        that.resposeExportInstance("all");
      },
      btn2: function () {
        layer.closeAll();
        that.exportLoading = 1;
        that.resposeExportInstance("sec");
      },
      btn3: function () {
        layer.closeAll();
        that.resposeExportInstance("select");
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
  tableN: string;
  resposeExportInstance(allOrCurrent: string) {
    let selmtID = [];
    if (allOrCurrent == "select") {
      let arr: Array<any> = [];
      for (let datas of this.dataList) {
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

    if (allOrCurrent === "all") {
      data = "&moduleID=" + this.moduleID;
    } else {
      data =
        "&moduleID=" +
        this.moduleID +
        "&pageNum=" +
        this.pageIndex +
        "&pageSize=" +
        this.pageSize;
    }
    if (allOrCurrent == "select") {
      data += "&instanceIDs=" + JSON.stringify(selmtID);
    }
    if (!this.filter.ralationshipID) {
      data = data + "&keyword=" + this.filter.relaKeyword;
    } else {
      data =
        data +
        "&relaKeyword=" +
        this.filter.relaKeyword +
        "&ralationshipID=" +
        this.filter.ralationshipID;
    }
    if (checkedrela.length > 0) {
      data =
        data + "&needRelationship=true" + "&relationshipIDs=" + checkedrela;
    } else {
      data = data + "&needRelationship=" + "&relationshipIDs=" + checkedrela;
    }
    data += `&isDataMaintainExport=true&order=${this.filter.order}&orderBy=${this.filter.orderBy}`; //是否是数据维护的导出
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
  // 不知道干啥的 可能是获取isDeletable
  exlName: string = "";
  isDeletable: boolean = true; // 是否可删除
  getModuleName() {
    return new Promise((resolve) => {
      let url1 = "module/getModuleInfo.do?moduleID=" + this.moduleID;
      this.CmdbService.getDataByFullUrl(url1).subscribe((data) => {
        if (data["code"] == "000000") {
          this.exlName = data.data.moduleName;
          this.isDeletable = data.data.isDeletable;
        } else {
          // toastr["error"](data['message'], '提示：');
        }
        // resolve();
      });
    });
  }

  //   获取属性以及关系
  getModuleRalationshipList() {
    return new Promise((resolve) => {
      this.checkRela = [];
      this.allRelaChecked = false;
      this.RelaIndeterminate = false;
      let url =
        "ralationship/getModuleRalationshipList.do?selectedModuleID=" +
        this.moduleID;
      this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
        if (data["code"] == "000000") {
          this.checkRela = data.data;
        }

        resolve(true);
      });
    });
  }

  //关系分组方法
  //获取所有关系分组
  allRelaGroup: any = [];
  getAllRelaGroup() {
    return new Promise((resolve) => {
      let moduleID = this.moduleID;
      let url = "";
      if (moduleID && moduleID != undefined) {
        url =
          "ralationshipGroup/getRalationshipGroupList.do?moduleID=" + moduleID;
      } else {
        url = "ralationshipGroup/getRalationshipGroupList.do";
      }
      this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
        if (data["code"] == "000000") {
          resolve(data["data"]);
          this.allRelaGroup = data["data"];
        }
      });
    });
  }
  ////CI啊CI
  /*获取当前模型所有数据  
    带insID为编辑CI 返回数据中instance select中true则为已关联实力 要在table中展示
    不带则为新建CI instance中所有select均为false table数据为空
    */
  allInfo: any = [];
  saveInsArr: any = {}; //保存实例关系数据
  isLoadingFinish: boolean = false; //是否加载完成
  getAllModuleInfo(insId?: string) {
    return new Promise((resolve) => {
      this.isLoadingFinish = true;
      let url = "";
      if (insId != undefined) {
        //编辑
        url =
          "instance/getRelationshipedInstance.do?moduleID=" +
          this.moduleID +
          "&instanceID=" +
          insId +
          "&from=" +
          "1" +
          "&to=" +
          "99999";
      } else {
        //新建
        url = "instance/getRelationshipedInstance.do?moduleID=" + this.moduleID;
      }
      this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
        this.isLoadingFinish = false;
        if (data.code == "000000") {
          resolve(data.data);
          this.allInfo = data.data;
          //如果不点击后面tab页会不初始化组件就会丢数据，所以先存一次原数据
          let obj: any = {};
          for (let relaDatas of data.data) {
            obj[relaDatas.ralationshipID] = [];
            for (let insDatas of relaDatas.instance) {
              if (insDatas.private_selected) {
                obj[relaDatas.ralationshipID].push(insDatas.private_id);
              }
            }
          }
          this.saveInsArr = obj;
        }
      });
    });
  }
  //属性分组方法
  //获取模型属性分组
  attrGroup: any = [];
  getAttrGroup() {
    let url = "attributesGroup/getAttributesGroup.do";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        this.attrGroup = data["data"];
      }
    });
  }
  newModInsFlag: number = 1; //新建模型CI标志
  //验证CI输入
  validInsFlag: string = "";
  //CI编辑模型
  editModuleIns: any = {};

  title: string = "";

  showNewOrEditModal = false; //新建或编辑模型CI弹窗标志
  //新建模型CI
  newModalInstance() {
    let that = this;
    that.showNewOrEditModal = true;
    that.getAllModuleInfo("");
    setTimeout(() => {
      that.title = "新建";
      that.saveInsArr = {};
      that.newModInsFlag = 1;
      that.validInsFlag = "";
      that.doFlag = Math.random();
      layer.open({
        type: 1,
        title: "新增",
        content: $("#NewOrEditModalInstance"),
        area: ["1150px", "650px"],
        shade: 0,
        maxmin: true,
        moveOut: true,
        offset: "auto",
        cancel: function (index: any) {
          $("#NewOrEditModalInstance .cancel-btn").click();
          return false;
        },
      });
    }, 0);
  }
  //CI验证
  validateIns(param: any, val: string) {
    //验证数字
    if (param.attributesType == "INTEGER") {
      /^[0-9]*$/.test(val) || val == ""
        ? (this.validInsFlag = "")
        : (this.validInsFlag = param.attributesID);
    } else {
      //小数
      /^-?\d+\.\d+$/.test(val) || /^[0-9]*$/.test(val) || val == ""
        ? (this.validInsFlag = "")
        : (this.validInsFlag = param.attributesID);
    }
  }
  //获取selTable选中数据
  getRelaData(data: any, ind: any, attrid: any) {
    let that = this;
    if (ind == "xj") {
      that.saveInsArr = that.saveInsArr ? that.saveInsArr : {};
      if (data.data.length > 0) {
        if (attrid != null) {
          for (let i of this.columnList) {
            if (i.attributesID == attrid) {
              this.editModuleIns[i.attributesName] = data.data[0]["名称"];
              this.editModuleIns[i.instanceColumnName] =
                data.data[0]["private_id"];
            }
          }
        }
        that.saveInsArr[data.id] = [];
        let k: any;
        for (let i in that.allInfo) {
          if (that.allInfo[i]["ralationshipID"] == data.id) {
            that.allInfo[i]["instance"] = [];
            k = i;
          }
        }
        for (let obj of data.data) {
          that.saveInsArr[data.id].push(obj.private_id);
          obj.private_selected = true;
          that.allInfo[k]["instance"].push(obj);
        }
      } else {
        if (attrid != null) {
          for (let i of this.columnList) {
            if (i.attributesID == attrid) {
              this.editModuleIns[i.attributesName] = "";
              this.editModuleIns[i.instanceColumnName] = "";
            }
          }
        }
        that.saveInsArr[data.id] = [];
      }
    }
  }
  //保存新建模型CI
  saveInstance() {
    let url = "instance/modifyInstance.do?moduleID=" + this.moduleID;
    if (this.title == "新建") {
      url = "instance/addInstance.do?moduleID=" + this.moduleID;
    }

    let params =
      "instance=" +
      JSON.stringify(this.editModuleIns) +
      "&relationship=" +
      JSON.stringify(this.saveInsArr);
    this.CmdbService.postDataByFullUrl(url, params).subscribe((data) => {
      if (data["code"] == "000000") {
        toastr["success"]("保存成功", "模型CI");
        this.clearNewModal();
        this.searchData();
      } else {
        toastr["error"](data["message"], "模型CI");
        return false;
      }
    });
  }
  // 取消
  cancelInstance() {
    let that = this;
    layer.confirm(
      "是否要保存",
      {
        btn: ["保存", "取消"], //按钮
        zIndex: layer.zIndex,
        success: function (layero: any) {
          layer.setTop(layero);
        },
      },
      function (index: any) {
        that.saveInstance();
        layer.close(index);
      },
      function () {
        that.clearNewModal();
      }
    );
  }
  //删除CI
  delInstance() {
    let curThis = this;
    swal(
      {
        title: "确定删除此CI吗？",
        // text: "You will not be able to recover this imaginary file!",
        type: "warning",
        showCancelButton: true,
        confirmButtonClass: "btn-danger",
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        closeOnConfirm: false,
        closeOnCancel: true,
      },
      function (isConfirm: any) {
        if (isConfirm) {
          let url =
            "instance/deleteInstance.do?moduleID=" +
            curThis.moduleID +
            "&instanceID=" +
            curThis.editModuleIns["instanceID"] +
            "&isDeletable=" +
            curThis.isDeletable;
          curThis.CmdbService.getDataByFullUrl(url).subscribe((data) => {
            if (data["code"] == "000000") {
              swal("删除CI成功", "", "success");
              curThis.clearNewModal();
              curThis.searchData();
            } else {
              swal("删除失败", data.message, "error");
              return false;
            }
          });
        } else {
          return;
        }
      }
    );
  }

  clearNewModal() {
    this.editModuleIns = {};
    layer.closeAll();
    var length = $("#NewOrEditModalInstance")
      .parent()
      .parent()
      .attr("id")
      .toString().length;
    layer.close(
      $("#NewOrEditModalInstance")
        .parent()
        .parent()
        .attr("id")
        .toString()
        .substring(11, length)
    );
    $("#NewOrEditModalInstance").css({ display: "none" });

    setTimeout(() => {
      this.showNewOrEditModal = false;
    }, 500);
  }

  // 双击编辑
  wait: any;
  editInstance(row: any) {
    let that = this;
    this.showNewOrEditModal = true;

    that.editModuleIns = JSON.parse(JSON.stringify(row));
    // console.log(row, that.editModuleIns);
    that.editModuleIns.editType = "edit"; // 编辑类型
    that.getAllModuleInfo(row.ID);
    // loading 500
    this.wait = layer.open({
      type: 3,
      time: 500,
      zIndex: layer.zIndex,
      success: function (layero: any) {
        layer.setTop(layero);
      },
    });
    setTimeout(() => {
      that.title = "编辑";
      that.saveInsArr = {};

      layer.open({
        type: 1,
        title: row.moduleName + " -- " + row.Name,
        content: $("#NewOrEditModalInstance"),
        area: ["1150px", "650px"],
        shade: 0,
        maxmin: true,
        moveOut: true,
        offset: "auto",
        cancel: function (index: any) {
          $("#NewOrEditModalInstance .cancel-btn").click();
          return false;
        },
      });
    }, 500);
  }
  // 修改保存
  editsave() {
    let saveList = this.dataList.filter((item: any) => item.checked);
    if (saveList.length == 0) {
      toastr["error"]("请先勾选实例再保存", "提示：");
      return;
    }
    let param = {
      moduleID: this.moduleID,
      modifyInstances: saveList,
    };
    let url = `instance/batchModifyModuleInstance.do`;
    this.CmdbService.postDataByFullUrl(
      url,
      param,
      "application/json"
    ).subscribe((data) => {
      if (data.code == "000000") {
        toastr["success"]("修改成功", "模型CI");
        this.getData();
      } else {
        toastr["error"](data["message"], "模型CI");
      }
    });
  }

  // 模型列表
  modelList: any = [];
  searchRoleModel() {
    this.CmdbService.getDataByFullUrl(
      `authorityRole/searchRoleModel.do?userId=${this.CmdbService.getUserID()}`
    ).subscribe((data) => {
      if (data.code == "000000") {
        this.modelList = data.data;
        if (this.modelList.length > 0) {
          this.moduleID = this.modelList[0].moduleId; // 默认第一个模型
          this.init();
        }
      }
    });
  }

  // 批量编辑
  batchEditsave() {
    let curthis = this;
    let tempinstance = JSON.stringify(this.formData);
    let tempinstancelist: any = [];
    for (let ins of this.dataList) {
      if (ins.checked) {
        let tins = {
          instanceID: ins.ID,
          Name: ins["名称"],
          CICode: ins["CICode"],
        };
        tempinstancelist.push(tins);
      }
    }
    if (tempinstancelist.length == 0) {
      toastr["error"]("未选择实例", "模型CI");
      return;
    }
    if (tempinstance == "{}") {
      toastr["error"]("未填写修改内容", "模型CI");
      return;
    }
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "instance/batchInstance.do",
      data: {
        moduleID: this.moduleID,
        instance: tempinstance,
        instanceIDs: JSON.stringify(tempinstancelist),
      },
      success: function (data: any) {
        if (data.code == "000000") {
          toastr["success"]("批量修改成功", "模型CI");
          curthis.search(0);
          curthis.searchData();
        } else {
          toastr["error"](data["message"], "模型CI");
        }
      },
      dataType: "json",
    });
  }
}
