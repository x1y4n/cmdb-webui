import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';

@Component({

    selector: 'icon-main',
    templateUrl: './../view/icon-main.component.html'
})
export class IconMainComponent implements OnInit {

    //tab名字
    tabInfo: string
    
    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) { }

    ngOnInit() { }

    //子给父
    tabClick(tabInfo: string) {
        this.tabInfo = tabInfo
    }
}
