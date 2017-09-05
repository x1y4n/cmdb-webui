import { Component, OnInit, Input, EventEmitter, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Jsonp } from '@angular/http';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';

@Component({

    selector: 'cmdb-module',
    templateUrl: '../view/cmdb-module.component.html'
})
export class CmdbModuleComponent implements OnInit {

    show: number = 1;

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute, private jsonp: Jsonp) { }



    ngOnInit() {
        // this.CmdbService.getData(this.url, true).subscribe(data => {
        //     if (data['code'] == '000000') {
        //         for (var key in data['data']) {
        //             if (this.nodeName == key) {
        //                 this.tabs = data[0][key]
        //             }
        //         }
        //     }
        // })

    }

    showOrNot(state: number) {
        this.show = state
        console.log(this.show)
    }

}