import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
declare var $: any;
@Component({
    selector: 'cmdb-table',
    templateUrl: './../view/cmdb-table.component.html',
    styleUrls: ['./style.css']
})
export class CmdbTableComponent implements OnInit {


    //表头
    selName: Array<any> = []

    //接受传递来的id
    @Input()
    tabInfo: string

    //高级搜索input
    showSel: boolean = false

    //高级搜索数据
    selData: object = {}

    //选中row发给父id
    @Output()
    showDetail: EventEmitter<any> = new EventEmitter<any>()


    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {

    }
    ngOnChanges(changes: SimpleChanges) {
        console.log(this.tabInfo)
    }

    //根据表头查数据
    getSelData(event: any) {
        console.log(event)
        this.selName = event
    }

    showDetails(id: string) {
        this.showDetail.emit(id)
        console.log('ddd')
    }
    sinSelect() {
        console.log('select')
    }
    //高级搜索
    multiSelect() {
        if (this.showSel == false) {
            this.showSel = true
            for (let name of this.selName) {
                this.selData[name] = ''
            }

        } else {
            this.showSel = false
            for (let name of this.selName) {
                this.selData[name] = ''
            }
        }
    }
    //查询
    select() {
        console.log(this.selData)
    }

}