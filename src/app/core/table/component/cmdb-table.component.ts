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
    //关键字搜索
    keywords: string = ''
    //认领1 未认领0
    maintain: string = '0'
    //认领选中的表格行id
    instanceID: any

    //选中row发给父id
    @Output()
    showDetail: EventEmitter<any> = new EventEmitter<any>()
    //输入keyword传给父
    @Output()
    keyChange: EventEmitter<any> = new EventEmitter<any>()
    //选中表头传给父
    @Output()
    selTitChange: EventEmitter<any> = new EventEmitter<any>()
    //选中认领状态传给父
    @Output()
    maintChange: EventEmitter<any> = new EventEmitter<any>()

    //表头
    @Input()
    allRow: Array<any> = []
    //表格数据
    @Input()
    data: any = []


    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {

    }
    ngOnChanges(changes: SimpleChanges) {
        if ((changes['tabInfo'] != null) && (changes['tabInfo'].currentValue != changes['tabInfo'].previousValue)) {
            this.keywords = ''
            this.showSel = false
            this.selData = {}
            this.maintain = '0'
            this.selName = []
            this.data = []
        }
    }

    //根据表头查数据 0-查询数据
    getSelData(event: any) {
        //写默认显示的表头

        console.log(event)
        this.selName = event
        let params = {
            flag: 0,
            data: event
        }
        this.selTitChange.emit(params)
    }

    showDetails(id: string) {
        this.showDetail.emit(id)

    }

    //关键字搜索
    sinSelect() {
        this.keyChange.emit(this.keywords)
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
                let params = {
                    flag: 1,
                    data: this.selData
                }
                this.selTitChange.emit(params)
                // console.log(this.selData + '3333333333333333333333333333')
            }
        }
    }
    //高级搜索查询 1-查询
    select() {
        console.log(this.selData)
        let params = {
            flag: 1,
            data: this.selData
        }
        this.selTitChange.emit(params)
    }
    //认领过滤
    maintainChange() {
        this.maintChange.emit(this.maintain)
    }

    //认领选中的row
    checkRow(instanceID: any) {
        console.log(instanceID)
    }

}