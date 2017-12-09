import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
declare var $: any;
@Component({
    selector: 'select-input',
    templateUrl: './../view/select-input.component.html',
    styleUrls: ['./style.css']
})
export class SelectInputComponent implements OnInit {

    //input输入值
    inputToSel: string = ''

    //传入下拉选择全部值
    @Input()
    optionValue: Array<any> = [{
        data: { moduleID: 3, 整数属性: 1, 文章属性: "aaa", imagePath: "/icons/APPFuWuQi_40.png", CreateUser: "admin", ID: 3 },
        moduleID: 3,
        name: "D楼机房1",
        ralationshipID: 106
    }, {
        data: { moduleID: 3, 整数属性: 2, 文章属性: "testimport", imagePath: "/icons/APPFuWuQi_40.png", CreateUser: "admin", ID: 4 },
        moduleID: 3,
        name: "D楼机房2",
        ralationshipID: 13
    }]

    //下拉框传入值拆分
    @Input()
    optionParam: Array<any> = ['name', 'data.ID']



    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {

    }
    ngOnChanges(changes: SimpleChanges) {

    }

    searchOpt() {
        console.log(this.inputToSel)
    }

    addOpt() {

    }
}