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
  validateForm: FormGroup;
  controlArray: any = [
    { name: "入库日期", key: "entryStorageDate", type: "date" },
    { name: "类型", key: "assetType", type: "select" },
  ];

  stateList = ["服务器", "存储设备", "网络设备"];

  columnList: any = [];
  defaultColumnList: any = [
    {default:true, name: "数据中心名称", key: "数据中心名称" ,width: "150px"},
    {default:true, name: "设备总数", key: "设备总数" ,width: "100px"},
    {default:true, name: "我司设备", key: "我司设备" ,width: "100px"},
    {default:true, name: "非我司设备", key: "非我司设备" ,width: "100px"},
    {default:true, name: "在架设备", key: "在架设备" ,width: "100px"},
    {default:true, name: "库存设备", key: "库存设备" ,width: "100px"},
    {default:true, name: "库存新设备", key: "库存新设备" ,width: "100px"},
    {default:true, name: "库存老设备", key: "库存老设备" ,width: "100px"},
  ];
  formatDateTime(date: any) {
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? "0" + m : m;
    var d = date.getDate();
    d = d < 10 ? "0" + d : d;
    return y + "-" + m + "-" + d;
  }

getParams(url:string):string{
  let params:any = {
    equip: this.validateForm.value["assetType"]&&this.validateForm.value["assetType"].join(","),
    date: this.validateForm.value["entryStorageDate"]&&this.formatDateTime(
      this.validateForm.value["entryStorageDate"]
    ),
  };
  console.log(params);
  url = url + "?";
  for (let key in params) {
    if(params[key]){
      url += `${key}=${params[key]}&`;
    }
  }
  url = url.slice(0, -1);
  return url;
}
  exportFile() {
    let url = "inventory/exportData.do";
    window.open(config.webServer + this.getParams(url));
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
  listOfDisplayData: Array<any> = [];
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
    this.columnList = [...this.defaultColumnList];  
    this.validateForm.patchValue({ assetType:["服务器"] });
    this.listOfDisplayData = [];
    this.getEquipType();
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
  getEquipType(){
    let url= 'inventory/equipTypeList.do'
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        this.stateList = data.data;
      }
    });
  }
  getList() {
    const that = this;
    that.loadingData = true;
    that.listOfDisplayData = [];
    let url = "inventory/getData.do";
    this.CmdbService.getDataByFullUrl(this.getParams(url)).subscribe((data) => {
        if (data["code"] == "000000") {
          let {arr,resultList} = data.data;
          if(arr){
            that.columnList =[...that.defaultColumnList,...arr.split(",").map((item:any)=>{
              return {name: item, key: item ,width: "100px"}
            })]
          }
          that.listOfDisplayData = resultList;
          that.loadingData = false;
          that.loadingData = false;
        } else {
          that.columnList = [];
          that.loadingData = false;
        }
      });
  }

  search() {
    this.getList();
  }
}
