import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
declare var config: any;
declare var cookie: any;


@Component({

    selector: 'cmdb-nav',
    templateUrl: './../view/cmdb-nav.component.html',
    styleUrls: ['./style.css']
})
export class CmdbNavComponent implements OnInit {

    userName: string;

    //页面监听
    pageHeight: number

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) { }

    ngOnInit() {
        this.userName = this.CmdbService.getUserName()
        console.log('this.userNAm' + this.userName)

        this.pageHeight = document.documentElement.clientHeight - 65

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                // console.log('ddd' + document.documentElement.clientHeight );
                this.pageHeight = document.documentElement.clientHeight - 65
                // console.log(this.pageHeight);
            });



    }
    @Input()
    url: string
    @Input()
    id: any

    @Input()
    tabs: any[] = [{
        name: '资源总览',
        // icon:'fa fa-area-chart',
        link: 'business'
    }, {
        name: '维护管理',
        // icon:'fa fa-area-chart',
        link: 'business'
    }, {
        name: '消费管理',
        // icon:'fa fa-area-chart',
        link: 'topo-main'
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
        link: 'icon-main'
    }
    ]



    //登出
    checkoutlog() {
        if (confirm('确定要退出系统吗？')) {
            this.outlogin()
        }
    }

    outlogin() {
        let url = "user/logout.do";
        this.CmdbService.getData(url).subscribe((data: any) => {
            if (data["code"] == "000000") {
            } else {
            }
        });
        new cookie().deleteCookie("userID", "/");
        new cookie().deleteCookie("userName", "/");
        new cookie().deleteCookie("trueName", "/");
        new cookie().deleteCookie("sessionID", "/");
        this.router.navigate(["/", "login"]);
    }


}