import { Component, OnInit, AfterViewInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { HttpClient, HttpRequest, HttpResponse } from "@angular/common/http";
import { NzMessageService, UploadFile } from "ng-zorro-antd";
import { Observable } from "rxjs/Observable";
import * as FileSaver from "file-saver";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
import * as XLSX from "xlsx";
import { FormBuilder, FormGroup, FormControl } from "@angular/forms";

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({
  selector: "report-warehouse",
  templateUrl: "./../view/report-warehouse.component.html",
  styleUrls: ["./report-warehouse.css"],
})
export class ReportWarehouseComponent implements OnInit, AfterViewInit {
  uploading = false;
  fileList: UploadFile[] = [];
  IPfileList: UploadFile[] = [];
  // 查询关键字
  keyword: string = "";
  validateForm: FormGroup;
  exportLoading: Boolean = false;
  displayData: Array<any> = [];
  controlArray: any = [
    { name: "设备类型", key: "assetType", type: "select" },
    { name: "采购申请人", key: "purchasePerson", type: "input" },
    { name: "购买日期", key: "purchaseDate", type: "date" },
    { name: "入库日期", key: "entryStorageDate", type: "date" },
    { name: "品牌", key: "brand", type: "input" },
    { name: "供应商", key: "vendor", type: "input" },
  ];
  stateList = ["服务器", "存储设备", "网络设备"];
  searchState: Array<any> = [];
  isFeedBack = false;
  attributeValueIncorrect = false;
  relationshipIncorrect = false;
  remarks: string = "";

  moduleInstanceName: string = "";
  formatDateTime(date: any) {
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? "0" + m : m;
    var d = date.getDate();
    d = d < 10 ? "0" + d : d;
    return y + "-" + m + "-" + d;
  }

  fileName = "";

  filterState(value: string[]): void {
    this.searchState = value;
    this.sortsearch();
  }
  resetForm() {
    this.validateForm.reset();
  }
  _allChecked = false;
  _dataSet: any = [];
  _indeterminate = false;

  currentPageDataChange($event: Array<any>): void {
    this.displayData = $event;
  }

  refreshStatus(): void {
    if (this.listOfDisplayData.length === 0) {
      this._allChecked = false;
      this._indeterminate = false;
      return;
    }
    const allChecked = this.displayData.every(
      (value) => value.checked === true
    );
    const allUnChecked = this.displayData.every((value) => !value.checked);
    this._allChecked = allChecked;
    this._indeterminate = !allChecked && !allUnChecked;
  }

  _checkAll(value: boolean): void {
    this.displayData.forEach((data) => (data.checked = value));
    this.refreshStatus();
  }

  exportFile() {
    // 导出文件
    let final: any = [];
    this.listOfDisplayData.forEach((item) => {
      if (item.checked) {
        final.push({
          设备类型: item["设备类型"],
          品牌: item["品牌"],
          型号: item["型号"],
          序列号: item["序列号"],
          U数: item["U数"],
          采购申请人: item["采购申请人"],
          采购项目: item["采购项目"],
          购买日期: item["购买日期"],
          供应商: item["供应商"],
          资产负责人: item["资产负责人"],
          入库日期: item["入库日期"],
          MA到期时间: item["MA到期时间"],
        });
      }
    });
    if (final.length === 0) {
      toastr["warning"]("请选择导出内容");
      return;
    }
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(final);
    const workbook: XLSX.WorkBook = {
      Sheets: { data: worksheet },
      SheetNames: ["data"],
    };
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    //这里类型如果不正确，下载出来的可能是类似xml文件的东西或者是类似二进制的东西等
    this.saveAsExcelFile(excelBuffer, "模板");
  }
  saveAsExcelFile(buffer: any, fileName: string) {
    const data: Blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });
    FileSaver.saveAs(
      data,
      fileName + "_export_" + new Date().getTime() + ".xls"
    );
    // 如果写成.xlsx,可能不能打开下载的文件，这可能与Excel版本有关
  }

  constructor(
    private fb: FormBuilder,
    private CmdbService: CmdbService,
    private route: ActivatedRoute,
    private msg: NzMessageService
  ) {}

  //页面的高度自适应
  pageHeight: number;
  tabHeight: number;
  isVisible = false;
  allrelaChecked = false;
  indeterminate = true;
  loadingData = false;
  checkOptionsOne = [
    { label: "Apple", value: "Apple", checked: true },
    { label: "Pear", value: "Pear", checked: false },
    { label: "Orange", value: "Orange", checked: false },
  ];
  total: number = 0;
  currentTotal: number = 0;

  updateAllChecked() {
    this.indeterminate = false;
    if (this.allrelaChecked) {
      this.checkOptionsOne.forEach((item) => (item.checked = true));
    } else {
      this.checkOptionsOne.forEach((item) => (item.checked = false));
    }
  }

  updateSingleChecked() {
    if (this.checkOptionsOne.every((item) => item.checked === false)) {
      this.allrelaChecked = false;
      this.indeterminate = false;
    } else if (this.checkOptionsOne.every((item) => item.checked === true)) {
      this.allrelaChecked = true;
      this.indeterminate = false;
    } else {
      this.indeterminate = true;
    }
  }
  sortName: string | null = null;
  sortValue: string | null = null;
  sort(sort: { key: string; value: string }): void {
    this.sortName = sort.key;
    this.sortValue = sort.value;
    this.sortsearch();
  }

  listOfDisplayData: Array<any> = [...this._dataSet];
  sortsearch() {
    setTimeout(() => {
      this.listOfDisplayData = [];
      this.currentTotal = 0;
    }, 10);
    const that = this;
    const filterFunc = (item: any) => {
      return that.searchState.length
        ? that.searchState.some(
            (state) => item["状态"] && item["状态"].indexOf(state) !== -1
          )
        : true;
    };
    const data = that._dataSet.filter((item: any) => filterFunc(item));
    if (that.sortName && that.sortValue) {
      setTimeout(() => {
        let tempsortlist = data.sort((a: any, b: any) =>
          that.sortValue === "ascend"
            ? a[that.sortName] > b[that.sortName]
              ? 1
              : -1
            : b[that.sortName] > a[that.sortName]
            ? 1
            : -1
        );
        let tempsortlist1 = []; // 值为空
        let tempsortlist2 = [];
        for (let tems of tempsortlist) {
          if (!tems[that.sortName]) {
            tempsortlist1.push(tems);
          } else {
            tempsortlist2.push(tems);
          }
        }
        that.listOfDisplayData = tempsortlist2.concat(tempsortlist1);
        that.currentTotal = tempsortlist.length;
        that.loadingData = false;
      }, 10);
    } else {
      setTimeout(() => {
        that.listOfDisplayData = data;
        that.currentTotal = data.length;
        that.loadingData = false;
      }, 10);
    }
  }
  ngOnInit() {
    setTimeout(() => {
      toastr.options = {
        closeButton: true,
        debug: false,
        progressBar: true,
        positionClass: "toast-center-center",
        onclick: null,
        showDuration: "300",
        hideDuration: "1000",
        timeOut: "2000",
        extendedTimeOut: "1000",
        showEasing: "swing",
        hideEasing: "linear",
        showMethod: "fadeIn",
        hideMethod: "fadeOut",
      };
    }, 10);
    this.pageHeight = document.documentElement.clientHeight - 110;
    this.route.queryParams.subscribe((item: any) => {
      this.keyword = item.keywords;
      this.queryES();
    });

    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
    this.validateForm = this.fb.group({});

    for (let i of this.controlArray) {
      this.validateForm.addControl(i.key, new FormControl());
    }
    this.validateForm.patchValue({ assetType: "服务器" });
    this._dataSet = [];
    this.listOfDisplayData = [];
    this.currentTotal = 0;
  }
  ngAfterViewInit() {
    this.setScrollTop();
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.setScrollTop();
      });
  }
  setScrollTop() {
    if ($("#scrollTop").width() > 950) {
      $("#scrollTop").css("overflow", "hidden");
    } else {
      $("#scrollTop").css("overflow-x", "scroll");
    }
  }
  // 全局搜索查询
  queryES() {
    const that = this;
    that.loadingData = true;
    that._dataSet = [];
    that.listOfDisplayData = [];
    that.currentTotal = 0;
    that.isAll = false;
    that._allChecked = false;
    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "es/globalResourcesSearch.do",
      data: { keyword: this.keyword },
      success: function (data: any) {
        if (data.code == "000000") {
          setTimeout(() => {
            that._dataSet = data.data.resultSet;
            that.listOfDisplayData = data.data.resultSet;
            this.currentTotal = data.data.resultSet.length;
            that.loadingData = false;
            that._allChecked = false;
            that.isAll = false;
            that.total = data.data.resultCount;
          }, 10);
        } else {
          that.loadingData = false;
          that.total = 0;
        }
      },
      dataType: "json",
    });
  }
  getList() {
    const that = this;
    that.loadingData = true;
    that._dataSet = [];
    that.listOfDisplayData = [];
    that.currentTotal = 0;
    that._allChecked = false;
    that.total = 0;
    that.isAll = false;
    that.searchState = [];
    if (this.validateForm.value["entryStorageDate"]) {
      this.validateForm.value["entryStorageDate"] = this.formatDateTime(
        this.validateForm.value["entryStorageDate"]
      );
    }
    if (this.validateForm.value["purchaseDate"]) {
      this.validateForm.value["purchaseDate"] = this.formatDateTime(
        this.validateForm.value["purchaseDate"]
      );
    }

    $.ajax({
      type: "POST",
      xhrFields: { withCredentials: true },
      url: config.webServer + "consumeGraph/queryEntryStorageNotShelved.do",
      data: this.validateForm.value,
      success: function (data: any) {
        if (data.code == "000000") {
          if (data.data && JSON.stringify(data.data) != "{}") {
            setTimeout(() => {
              that._dataSet = data.data;
              that.listOfDisplayData = data.data;
              that.currentTotal = data.data.length;
              that.loadingData = false;
              that._allChecked = false;
              that.isAll = false;
              that.total = data.data.length;
            }, 10);
          } else {
            that.loadingData = false;
          }
        } else {
          that.loadingData = false;
          toastr["warning"](data.message);
        }
      },
      dataType: "json",
    });
  }

  search() {
    this.getList();
  }
  isAll: boolean = false;
  seleceAllPage() {
    this.isAll = !this.isAll;
    this._allChecked = this.isAll;
    this.listOfDisplayData.forEach((data) => (data.checked = this.isAll));
  }
}
