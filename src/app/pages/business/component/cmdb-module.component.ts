import { Component, OnInit, Input, EventEmitter, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Jsonp } from '@angular/http';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { data } from '../data';
declare var $: any;
@Component({

    selector: 'cmdb-module',
    templateUrl: '../view/cmdb-module.component.html'
})
export class CmdbModuleComponent implements OnInit {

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
        this.data = data['data'];

    }

    //切换tab
    showOrNot(state: number) {
        this.show = state
        console.log(this.show)
    }

    //新建属性定义
    addNewAttr() {
        let obj = {
            "Level": 8,
            "IsRequired": true,
            "Isable": true,
            "Islabel": true,
            "ModuleID": 100000001,
            "AttributesID": 200000008,
            "CreateUser": "rongquan",
            "CreateTime": "2017-09-01",
            "AttributesName": "200000008name",
            "Length": 4,
            "IsCode": false,
            "AttributesType": "int"
        }
        data['data'].push(obj)
    }

}