import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';

@Component({

    selector: 'icon-main',
    templateUrl: './../view/icon-main.component.html',
    styleUrls: ['./style.css']
})
export class IconMainComponent implements OnInit {

    //tab id
    tabInfo: string

    //icon是否变动 传组id
    iconInfo: object = {}
    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) { }

    ngOnInit() { }



    //子给父
    tabChange(tabInfo: string) {
        this.tabInfo = tabInfo
    }

    iconChange(iconInfo: any) {
        this.iconInfo = iconInfo
    }
}
