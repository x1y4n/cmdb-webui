import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';

declare var $: any;
@Component({

    selector: 'module-main',
    templateUrl: './../view/module-main.component.html',
    styleUrls: ['./style.css']
})
export class ModuleMainComponent implements OnInit, AfterViewInit {

    //子组件传递的tab信息
    tabInfos: any
    isRefresh: boolean

    constructor(private activatedRoute: ActivatedRoute) { }

    ngOnInit() {
    }

    ngAfterViewInit() {

    }

    //子给父
    tabClick(tabInfos: any) {
        this.tabInfos = tabInfos
    }

    //当修改模型信息后需要刷新页面
    moduleInfoChange(isRefresh: boolean) {
        this.isRefresh = isRefresh;
    }
    // getStyles() {
    //     let styles: any = {
    //         'min-height': window.innerHeight - 119 + 'px'
    //     }
    //     return styles;
    // }
}