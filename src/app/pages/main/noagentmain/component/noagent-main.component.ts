import { Component, OnInit, ViewChild } from "@angular/core";
import { Observable } from "rxjs";
import { registerLocaleData } from "@angular/common";
import { ConfigService } from "../config.service";
import zh from "@angular/common/locales/zh";
registerLocaleData(zh);
@Component({
  selector: "noagent-main",
  templateUrl: "./../view/noagent-main.component.html",
  styleUrls: ["base-style.css", "./style.css"],
})
export class NoagentMainComponent implements OnInit {
  @ViewChild("noagentReport") noagentReport: any;
  constructor(private configService: ConfigService) {}
  //页面的高度自适应
  pageHeight: number;
  pageWeight: number;
  ngOnInit() {
    this.configService.setListInfo(true);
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
  }
}
