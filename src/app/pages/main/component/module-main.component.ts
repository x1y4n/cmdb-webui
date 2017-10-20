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

    constructor(private activatedRoute: ActivatedRoute) { }

    ngOnInit() {
    }

    ngAfterViewInit() {

    }

    //子给父
    tabClick(tabInfos: any) {
        this.tabInfos = tabInfos
    }


    // getStyles() {
    //     let styles: any = {
    //         'min-height': window.innerHeight - 119 + 'px'
    //     }
    //     return styles;
    // }
}