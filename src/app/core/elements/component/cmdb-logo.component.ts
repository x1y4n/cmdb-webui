import { Component, OnInit, Renderer, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service'
import { Observable } from 'rxjs/Observable';
@Component({

    selector: 'cmdb-logo',
    templateUrl: './../view/cmdb-logo.component.html'
})
export class CmdbLogoComponent implements OnInit {



    tempWidth: string

    //收缩flag 1显示 2收缩
    flag: number = 1

    open: boolean = true;

    // resizeEvent:any
    constructor(private service: CmdbService) { }

    ngOnInit() {

        this.service.getSizeInTime().subscribe(size => {
            let logos = document.getElementById("logos")
            logos.style.width = (this.flag == 1) ? '0px' : '226px'
            setTimeout(() => {
                this.flag == 1 ? this.flag = 2 : this.flag = 1
            }, 0);
        })
        // this.tempWidth = this.width;
        // this.resizeEvent = document.createEvent('Event');
        // this.resizeEvent.initEvent('resize') 
    }

    // toggleLogo() {
    //     this.open = !this.open;
    //     if(this.width != this.tempWidth) {
    //         this.width = this.tempWidth;
    //     }else {
    //         this.width = '45px'
    //     }
    //     // document.dispatchEvent(this.resizeEvent);
    // }

    ngOnChanges() {

    }

}