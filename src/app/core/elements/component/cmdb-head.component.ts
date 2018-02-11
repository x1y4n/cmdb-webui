import { Component, OnInit, Renderer, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service'
declare var cookie: any;
declare var Base64: any;

@Component({

    selector: 'cmdb-head',
    templateUrl: './../view/cmdb-head.component.html'
})
export class CmdbHeadComponent implements OnInit {
    @Input()
    logoWidth = '235px'
    id: any
    userid: any

    //父传递来nav标志
    @Input()
    navToggle: any

    constructor(private service: CmdbService) {
    }

    ngOnInit() {
        this.userid = new Base64().decode(new cookie().getCookieValue("userID"))

    }
}