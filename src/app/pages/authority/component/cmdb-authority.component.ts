import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare let config: any;
declare var toastr: any;
declare var $: any
@Component({
    selector: 'cmdb-authority',
    templateUrl: './../view/cmdb-authority.component.html',
    styleUrls: ['../view/style.css']
})
export class CmdbAuthorityComponent implements OnChanges {

    //显示tab内页
    show: string = '1'

    //页面高度
    pageHeight: string

    ngOnInit() {
        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                // console.log('ddd' + document.documentElement.clientHeight );
                this.pageHeight = document.documentElement.clientHeight - 80 + 'px'
                // console.log(this.pageHeight);
            });
    }
    ngOnChanges() {

    }

    showOrNot(ind: string) {
        this.show = ind
    }
}