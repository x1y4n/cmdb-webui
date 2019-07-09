import { Component, OnInit } from '@angular/core';

@Component({

    selector: 'icon-main',
    templateUrl: './../view/icon-main.component.html',
    styleUrls: ['./style.css']
})
export class IconMainComponent implements OnInit {

    //tab id
    tabInfo: string

    //icon是否变动 传组id
    iconInfo: Object = {}
    constructor() { }

    ngOnInit() { }



    //子给父
    tabChange(tabInfo: string) {
        this.tabInfo = tabInfo
    }

    iconChange(iconInfo: any) {
        this.iconInfo = iconInfo
    }
}
