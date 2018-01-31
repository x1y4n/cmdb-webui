import { Component, OnInit, Input, EventEmitter, Output, Renderer, AfterViewInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
declare var config: any;
declare var cookie: any;
declare var Base64: any;
declare var md5: any;
declare var $: any;
declare let swal: any;


@Component({

    selector: 'cmdb-nav',
    templateUrl: './../view/cmdb-nav.component.html',
    styleUrls: ['./style.css']
})
export class CmdbNavComponent implements OnInit, AfterViewInit {

    userName: string;

    //页面监听
    pageHeight: number

    //密码
    oldpassword: string = "";
    newpassword: string = "";
    new2password: string = "";
    error: string;

    //nav收缩
    navShowOrNot: boolean = true

    //下部ul样式
    // ulBottom: boolean = true

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute, private renderer: Renderer) { }

    ngOnInit() {
        this.userName = this.CmdbService.getUserName()
        console.log('this.userNAm' + this.userName)

        this.pageHeight = document.documentElement.clientHeight - 45

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                // console.log('ddd' + document.documentElement.clientHeight );
                this.pageHeight = document.documentElement.clientHeight - 45

            });



    }

    ngAfterViewInit() {

    }

    //nav收缩展开
    @Output()
    navTog: EventEmitter<any> = new EventEmitter<any>()

    @Input()
    url: string
    @Input()
    id: any

    @Input()
    tabs: any[] = [{
        name: '总览',
        // icon:'fa fa-area-chart',
        link: 'front-page'
    }, {
        name: '维护管理',
        // icon:'fa fa-area-chart',
        link: 'maintain'
    }, {
        name: '消费管理',
        // icon:'fa fa-area-chart',
        link: 'consume'
    }, {
        name: '资源管理',
        // icon:'fa fa-area-chart',
        link: 'store-main'
    }, {
        name: '模型管理',
        // icon:'fa fa-area-chart',
        link: 'business'
    }
    ]

    tabss: any[] = [{
        name: '关系类型管理',
        // icon:'fa fa-tv',
        link: 'rela-main'
    },
    {
        name: '图标管理',
        // icon:'fa fa-tv',
        link: 'icon-main'
    },
    {
        name: '权限管理',
        // icon:'fa fa-tv',
        link: 'authority-main'
    },
    {
        name: '帮助',
        // icon:'fa fa-tv',
        // link: 'help-main'
    }
    ]

    //nav  show or not 
    //nav收缩通知echarts resize
    navToggle(flag: boolean) {
        this.navTog.emit(flag)
        setTimeout(() => {
            this.navShowOrNot = flag
            this.CmdbService.setSize(Math.random().toString())
        }, 0)
    }

    //帮助
    openPage(param: string) {
        if (param == '帮助') {
            window.open('resource/helper/国泰ICMDB- 使用手册（V1.3-180117）.pdf')
        }
    }

    //登出
    // checkoutlog() {
    //     if (confirm('确定要退出系统吗？')) {
    //         this.outlogin()
    //     }
    // }

    // outlogin() {
    //     let url = "user/logout.do";
    //     this.CmdbService.getData(url).subscribe((data: any) => {
    //         if (data["code"] == "000000") {
    //         } else {
    //         }
    //     });
    //     new cookie().deleteCookie("userID", "/");
    //     new cookie().deleteCookie("userName", "/");
    //     new cookie().deleteCookie("trueName", "/");
    //     new cookie().deleteCookie("sessionID", "/");
    //     this.router.navigate(["/", "login"]);
    // }





}