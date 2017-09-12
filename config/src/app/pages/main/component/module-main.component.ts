import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';

declare var $: any;
@Component({

    selector: 'module-main',
    templateUrl: './../view/module-main.component.html'
})
export class ModuleMainComponent implements OnInit, AfterViewInit {
    number: number
    title: string
    AppSystemName: string

    //子组件传递的tab信息
    tabInfo: any

    constructor(private activatedRoute: ActivatedRoute) { }

    ngOnInit() {
    }

    ngAfterViewInit() {

    }

    tabClick(tabInfo: any) {
        this.tabInfo = tabInfo
        console.log(tabInfo)
    }

    getStyles() {
        let styles: any = {
            'min-height': window.innerHeight - 119 + 'px'
        }
        return styles;
    }
}