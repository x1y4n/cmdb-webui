import { Component, OnInit } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { registerLocaleData } from "@angular/common";
import zh from "@angular/common/locales/zh";
import { CmdbService } from "../../../../core/service/cmdb-service.service";

registerLocaleData(zh);
declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;

@Component({
  selector: "hostserver-main",
  templateUrl: "./../view/hostserver-main.component.html",
  styleUrls: ["./base-style.css", "./style.css"],
})
export class HostserverMainComponent implements OnInit {
  constructor(private CmdbService: CmdbService) {}
  maintaingrouplist: Array<any> = [];
  maintainGroupID: number = 0;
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
          // data.data[0].groupName === '服务器维护组' ? this.getInstanceListByGroupID(82) : this.getInstanceListByGroupID(83, true)
        }
      }
    });
  }

  /**
   * 切换维护组
   */
  maintainGroupChange() {}
}
