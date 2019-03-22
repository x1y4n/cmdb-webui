import { Component, OnInit, Input, EventEmitter, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Jsonp } from '@angular/http';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
declare var $: any;
@Component({

    selector: 'topo-edit',
    templateUrl: '../view/topo-edit.component.html'
})
export class TopoEditComponent implements OnInit {

    //切换tab页面
    show: number = 1;

    data: any;

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute, private jsonp: Jsonp) { }



    ngOnInit() {
        // let url = 'http://192.168.1.158:9999/mockjsdata/3/getAttributesList';
        // this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        //     if (data["code"] == "000000") {
        //         this.data = JSON.parse(data["data"]);
        //     } else {
        //          console.log('接口不通啦')
        //     }

        // });


    }

    //切换tab
    showOrNot(state: number) {
        this.show = state
        console.log(this.show)
    }
    showNewRelaModal(){
        $("#newRelaModal").modal('show');
    }
    
}