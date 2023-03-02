import { Component, OnInit, AfterViewInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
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
  selector: "home",
  templateUrl: "./../view/home.component.html",
  styleUrls: ["./style.css"],
})
export class HomeComponent implements OnInit, AfterViewInit {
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

  //页面的高度自适应
  pageHeight: number;

  ngOnInit() {
    this.init();
    this.pageHeight = document.documentElement.clientHeight - 110;
    this.route.queryParams.subscribe((item: any) => {
      console.log(item);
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
  // 全局搜索查询
  search() {
    let temp = this.keywords.replace(/^\s+|\s+$/gm, "");
    this.keywords = temp;
    this.router.navigate(["/main/global-search"], {
      queryParams: { keywords: this.keywords, moduletype: this.moduletype },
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
              item.moduleName != "云集群"
            );
          });
        localStorage.setItem("allmodule", JSON.stringify(this.moduletypelist));
      } else {
        that.moduletypelist = [{ moduleName: "全部分类" }];
      }
    });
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
