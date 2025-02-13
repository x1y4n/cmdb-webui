import {
  Component,
  OnInit,
  AfterViewInit,
  EventEmitter,
  Input,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
// import { HttpClient, HttpRequest, HttpResponse } from "@angular/common/http";
import { NzMessageService, UploadFile } from "ng-zorro-antd";
import { Observable } from "rxjs/Observable";
// import * as FileSaver from "file-saver";
import { CmdbService } from "../../../../core/service/cmdb-service.service";
// import * as XLSX from "xlsx";
import { FormBuilder, FormGroup, FormControl } from "@angular/forms";

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({
  selector: "home",
  templateUrl: "./../view/home.component.html",
  styleUrls: ["./style.css"],
})
export class HomeComponent implements OnInit, AfterViewInit {
  uploading = false;
  fileList: UploadFile[] = [];
  // 全局搜索关键字
  keywords: string = "";
  moduletype: string = "全部分类";
  moduletypelist: Array<any> = [{ moduleName: "全部分类" }];
  constructor(
    private router: Router,
    private fb: FormBuilder,
    private CmdbService: CmdbService,
    private route: ActivatedRoute,
    private msg: NzMessageService
  ) {}
  @Input()
  isTop: Boolean = false;
  // 是否在顶部
  // isTop: EventEmitter<boolean> = new EventEmitter<boolean>();
  //页面的高度自适应
  pageHeight: number;

  ngOnInit() {
    this.init();
    this.pageHeight = document.documentElement.clientHeight - 110;
    this.route.queryParams.subscribe((item: any) => {
      // this.keyword = item.keywords;
    });

    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
  }
  // 初始化操作
  init() {
    this.route.queryParams.subscribe((item: any) => {
      this.keywords = item.keywords || "";
      this.moduletype = item.moduletype || "全部分类";
    });
    if (localStorage.getItem("allmodule")) {
      this.moduletypelist = JSON.parse(localStorage.getItem("allmodule"));
    } else {
      this.getAllModule();
    }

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
  }
  toDatabase() {
    this.router.navigate(["/main/database"]);
  }
  // 全局搜索查询
  search() {
    let temp = this.keywords.replace(/^\s+|\s+$/gm, "");
    this.keywords = temp;
    let goBackUrl = window.location.href.split("#")[1].split("?")[0];
    let url = `${window.location.origin}#${goBackUrl}?keywords=${this.keywords}&moduletype=${this.moduletype}`;
    //改变当前路由但不刷新页面 用来列表页返回保留keyword返回
    history.replaceState("", "", url);
    this.router.navigate(["/main/global-search"], {
      queryParams: {
        keywords: this.keywords,
        moduletype: this.moduletype,
      },
    });
    // this.router.navigate(["/main/resource-main"], {
    //   queryParams: { keywords: this.keywords },
    // });
  }
  getAllModule() {
    const that = this;
    let url = "module/getModules.do";
    this.CmdbService.getDataByFullUrl(url).subscribe((data) => {
      if (data["code"] == "000000") {
        that.moduletypelist = that.moduletypelist
          .concat(data["data"])
          .filter((item) => {
            return (
              item.moduleName != "IP" &&
              item.moduleName != "云服务器" &&
              item.moduleName != "云资源池" &&
              item.moduleName != "云集群" &&
              item.moduleName != "MAC地址" &&
              item.moduleName != "以太网端口" &&
              item.moduleName != "软件实例" &&
              item.moduleName != "Pkg包实例" &&
              item.moduleName != "Jar包实例"
            );
          });
        localStorage.setItem("allmodule", JSON.stringify(this.moduletypelist));
      } else {
        that.moduletypelist = [{ moduleName: "全部分类" }];
      }
    });
  }
  // 批量查询下载模板
  downloadFile() {
    const url = "instance/ipBulkQueryTemplateDownload.do";
    const filename = "ip批量查询模板.xlsx";
    var xhr = new XMLHttpRequest();
    xhr.open("post", config.webServer + url, true);

    xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhr.responseType = "blob"; // 返回类型blob
    xhr.withCredentials = true;
    xhr.send("");

    xhr.onreadystatechange = function () {
      if (xhr.readyState == 4 && xhr.status == 200) {
        var blob = xhr.response;
        var fileName = filename;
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
      }
    };
  }
  beforeUpload = (file: UploadFile): any => {
    this.fileList = [];
    if (file.name.indexOf(".xlsx") > 0) {
      this.fileList.push(file);
      this.handleUpload();
    } else {
      toastr["warning"]("文件格式错误", "提示：");
    }
    return false;
  };
  fileName = "";
  handleUpload(): void {
    let that = this;
    const formData = new FormData();
    const result = this.fileList;
    const url = "instance/ipBulkQuery.do";
    result.forEach((file: any) => {
      that.fileName = file.name;
      formData.append("file", file);
    });
    this.uploading = true;
    var xhr = new XMLHttpRequest();
    xhr.open("post", config.webServer + url, true);

    xhr.responseType = "blob"; // 返回类型blob
    xhr.withCredentials = true;
    xhr.send(formData);

    xhr.onreadystatechange = function () {
      if (xhr.readyState == 4 && xhr.status == 200) {
        that.uploading = false;
        var blob = xhr.response;
        var fileName = that.fileName;
        that.fileList = [];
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
      }
    };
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
}
