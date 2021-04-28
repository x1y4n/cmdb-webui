import { Component, OnInit } from "@angular/core";
import { Observable } from "rxjs/Observable";
import { DomSanitizer } from "@angular/platform-browser";

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({
  selector: "app-arch",
  templateUrl: "./../view/app-arch.component.html",
})
export class AppArchComponent implements OnInit {
  link: string = config.topoUrl;
  pageHeight: number;
  constructor(private sanitizer: DomSanitizer) {}
  ngOnInit() {
    this.pageHeight = document.documentElement.clientHeight - 110;

    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 110;
        // console.log(this.pageHeight);
      });
  }
  trust(url: string) {
    console.log(url)
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
