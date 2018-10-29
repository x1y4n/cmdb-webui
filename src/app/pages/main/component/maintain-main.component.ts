import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';

@Component({

    selector: 'maintain-main',
    templateUrl: './../view/maintain-main.component.html',
    styleUrls: ['./style.css']
})
export class MaintainMainComponent implements OnInit {
    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) { }

    //页面的高度自适应
    pageHeight: number
    tabHeight: number

    ngOnInit() {
        this.pageHeight = document.documentElement.clientHeight - 110

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 110
                // console.log(this.pageHeight);
            });

    }


}