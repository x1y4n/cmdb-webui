import {
  Component,
  OnInit,
  Input,
  EventEmitter,
  Output,
  Renderer,
  AfterViewInit,
} from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { CmdbService } from "../../service/cmdb-service.service";
import { Observable } from "rxjs/Observable";
declare var config: any;
declare var cookie: any;
declare var Base64: any;
declare var md5: any;
declare var $: any;
declare let swal: any;

@Component({
  selector: "cmdb-nav",
  templateUrl: "./../view/cmdb-nav.component.html",
  styleUrls: ["./style.css"],
})
export class CmdbNavComponent implements OnInit, AfterViewInit {
  userName: string;
  getIsAdmin: string;

  //页面监听
  pageHeight: number;

  //密码
  oldpassword: string = "";
  newpassword: string = "";
  new2password: string = "";
  error: string;

  //nav收缩
  navShowOrNot: boolean = true;

  //是否超级管理员 30超级 20系统 10普通
  isAdmin: string;

  //下部ul样式
  // ulBottom: boolean = true

  constructor(
    private router: Router,
    private CmdbService: CmdbService,
    private route: ActivatedRoute,
    private renderer: Renderer
  ) {}

  ngOnInit() {
    this.userName = this.CmdbService.getUserName();
    this.getIsAdmin = this.CmdbService.getIsAdmin();
    this.pageHeight = document.documentElement.clientHeight - 45;

    // 页面监听
    Observable.fromEvent(window, "resize")
      .debounceTime(100) // 以免频繁处理
      .subscribe((event) => {
        // 这里处理页面变化时的操作
        this.pageHeight = document.documentElement.clientHeight - 45;
      });

    setTimeout(() => {
      let arrCookie = document.cookie.split("; ");
      for (let i in arrCookie) {
        let arr = arrCookie[i].split("=");
        if (arr[0] == "isAdmin") {
          this.isAdmin = arr[1];
        }
      }
      let menu = this.CmdbService.getMenu();

      if (menu) {
        this.tabs = menu;
      } else {
        this.tabs = [
          {
            name: "首页",
            // icon:'fa fa-area-chart',
            link: "home",
            show: true,
          },
          // {
          //   name: "资源查询",
          //   // icon:'fa fa-area-chart',
          //   link: "resource-main",
          //   show: true,
          // },
          {
            name: "资源维护",
            // icon:'fa fa-area-chart',
            link: "resource-c",
            show: true,
            isCollapse: true,
            children: [
              {
                name: "我的资源",
                // icon:'fa fa-area-chart',
                link: "hostserver-main",
                params: -1,
                show: true,
              },
              {
                name: "应用模版",
                // icon:'fa fa-area-chart',
                link: "atom-main",
                show: true,
              },
              {
                name: "我的维护组",
                // icon:'fa fa-area-chart',
                link: "maintaingroup-main",
                show: true,
              },
              {
                name: "通知管理",
                // icon:'fa fa-area-chart',
                link: "configmodify-main",
                show: true,
              },
              {
                name: "无agent采集",
                // icon:'fa fa-area-chart',
                link: "noagent-main",
                show: true,
              },
              {
                name: "操作审计",
                // icon:'fa fa-area-chart',
                link: "operational-audit",
                show: true,
              },
            ],
          },
          {
            name: "资源管理",
            // icon:'fa fa-area-chart',
            link: "store-main",
            show: this.isAdmin === "30",
          },
          {
            name: "模型管理",
            // icon:'fa fa-area-chart',
            link: "business",
            show: this.isAdmin == "30" || this.isAdmin == "15" ? true : false,
          },
          {
            name: "应用架构",
            link: "app-arch",
            show: true,
          },
          {
            name: "报表中心",
            link: "report-center",
            show: true,
          },
          {
            name: "维护管理",
            link: "maintain",
            show: this.isAdmin === "30",
          },
          {
            name: "消费管理",
            link: "consume",
            show: this.isAdmin === "30",
          },
          {
            name: "机柜管理",
            link: "cabinet-manage",
            show: true,
          },    
          {
            name: "数据维护",
            link: "data-maintenance",
            show: true 
          },
        ];
        this.CmdbService.setMenu(this.tabs);
      }
      this.tabss = [
        //     {
        //     name: '自动发现',
        //     // icon:'fa fa-tv',
        //     link: 'auto-main',
        //     show: (this.isAdmin == '30' || this.isAdmin == '20') ? true : false
        // },
        {
          name: "关系类型管理",
          link: "rela-main",
          show: this.isAdmin == "30" ? true : false,
        },
        {
          name: "图标管理",
          link: "icon-main",
          show: this.isAdmin == "30" ? true : false,
        },
        {
          name: "权限管理",
          link: "authority-main",
          show: this.isAdmin == "30" ? true : false,
        },
        {
          name: "意见反馈",
          link: "feedback-main",
          show: true,
        },
        {
          name: "帮助（版本V2.3.4）",
          show: true,
        },
      ];
    }, 200);
  }

  ngAfterViewInit() {}

  //nav收缩展开
  @Output()
  navTog: EventEmitter<any> = new EventEmitter<any>();

  // 显示文字 滑动收缩美观问题
  showSpan: boolean = true;

  @Input()
  url: string;
  @Input()
  id: any;

  tabs: Array<any> = [];

  tabss: Array<any> = [];
  //nav  show or not
  // nav收缩发给父组件标记
  @Output()
  navToggleFlag: EventEmitter<any> = new EventEmitter<any>();
  //nav收缩通知echarts resize
  navToggle(flag: boolean) {
    //发给logo
    this.navToggleFlag.emit(Math.random());
    this.showSpan = !flag ? false : true;
    let nav1 = document.getElementById("nav1");
    let preUl = document.getElementById("preUl");
    nav1.style.width = flag ? "226px" : "0px";
    preUl.style.width = flag ? "226px" : "0px";
    setTimeout(() => {
      this.navTog.emit(flag);
      this.navShowOrNot = flag;
    }, 0);
    setTimeout(() => {
      //延迟发布给页面 发布的是变化后的值
      this.CmdbService.setSize(Math.random().toString());
    }, 400);
  }

  toggleMenuCollapse(tab: any) {
    this.tabs.forEach((ele) => {
      if (ele.name === "资源维护") {
        ele.isCollapse = !ele.isCollapse;
      }
    });
    this.CmdbService.setMenu(this.tabs);
  }

  //帮助
  openPage(param: string) {
    if (param == "帮助（版本V2.3.4）") {
      window.open("resource/helper/ICMDB-guidebook.pdf");
    }
  }
  setCurrentPageView() {}
}
