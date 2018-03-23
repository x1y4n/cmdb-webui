import { Component, OnInit, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import 'rxjs/Observable';
import { Observable } from 'rxjs/Observable';

@Component({
    selector: 'auto-mainpage',
    templateUrl: './../view/auto-mainpage.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoMainPageComponent implements OnInit {

    tabHeight: number
    tabs: Array<any> = []

    // 选择的nav
    selectNav: string = ''

    constructor(private router: Router, private route: ActivatedRoute) {

    }

    ngOnInit() {
        this.tabHeight = document.documentElement.clientHeight - 160


        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                // this.pageHeight = (document.documentElement.clientHeight - 100) + 'px'
                this.tabHeight = document.documentElement.clientHeight - 160
            });
        // this.route.firstChild.params.subscribe(params => {
        //     this.id = params['id'] || params['params'].split('%%')[0];
        //     this.route.params.subscribe(params1 => {
        //         this.userid = params1['id'];
        //     })
        // })
        // this.minHeight = screen.height - 190 + 'px'
        this.tabs = [{
            name: '发现任务',
            // icon:'fa fa-area-chart',
            link: 'auto-frontpage',
        }, {
            //     name: '机器脚本执行记录',
            //     // icon:'fa fa-area-chart',
            //     link: 'auto-shell',
            // }, {
            name: '执行历史',
            // icon:'fa fa-area-chart',
            link: 'auto-history',
        }
        ]

        this.selectNav = this.tabs[0].name
    }



}
