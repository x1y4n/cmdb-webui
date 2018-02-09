import { Component, OnInit, Renderer, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service'
import { Observable } from 'rxjs/Observable';
import { SimpleChange } from '@angular/core/src/change_detection/change_detection_util';
@Component({

    selector: 'cmdb-logo',
    templateUrl: './../view/cmdb-logo.component.html',
    styleUrls: ['./style.css']
})
export class CmdbLogoComponent implements OnInit {



    tempWidth: string

    //收缩flag 1显示 2收缩
    flag: number = 1

    open: boolean = true;

    //head传递来修改nav标志
    @Input()
    navToggle: any
    // resizeEvent:any
    constructor(private service: CmdbService) { }

    ngOnInit() {
        // this.tempWidth = this.width;
        // this.resizeEvent = document.createEvent('Event');
        // this.resizeEvent.initEvent('resize') 
    }

    ngOnChanges(change: SimpleChange) {
        if (change['navToggle'].firstChange) {
            this.flag = 1
            let logos = document.getElementById("logos")
            logos.style.width = '226px'
        } else {
            let logos = document.getElementById("logos")
            logos.style.width = (this.flag == 1) ? '0px' : '226px'
            setTimeout(() => {
                this.flag == 1 ? this.flag = 2 : this.flag = 1
            }, 0);
        }
    }

}