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
    selector: 'simple-nav',
    templateUrl: './../view/simple-nav.component.html',
    styleUrls: ['../view/style.css']
})
export class SimpleNavComponent implements OnChanges {

    //传入nav数据 字段
    @Input()
    datas: Array<any> = []
    @Input()
    params: Array<any> = []

    //父传入是否显示搜索框
    @Input()
    SearchShowOrNot: boolean

    par1: string = ''
    par2: string = ''
    //选中的li的id
    selId: string = ''
    //选中的li
    selRow: any = {}

    //关键字   并传给父
    keyword: string = ''
    @Output()
    keywordchange: EventEmitter<any> = new EventEmitter<any>()

    //选中li信息传给父
    @Output()
    selLiChange: EventEmitter<any> = new EventEmitter<any>()


    constructor(private CmdbService: CmdbService) { }

    ngOnInit() {
        this.keyword = ''
        if (this.datas && this.datas != []) {
            this.selId = this.datas[0][this.par2]
            this.selRow = this.datas[0]
            this.selLiChange.emit(this.datas[0])
        }


    }
    ngOnChanges() {
        this.par1 = this.params[0]//name
        this.par2 = this.params[1] //id
        if (this.selRow != {}) {
            for (let data of this.datas) {
                if (data[this.par2] == this.selRow[this.par2]) {
                    this.selRow = data
                }
            }
            this.selLiChange.emit(this.selRow)
        }
    }

    //关键字查询
    searchModel() {
        this.keywordchange.emit(this.keyword)
    }
    //选中li
    selectedLi(selData: any) {
        this.selId = selData[this.par2]
        this.selRow = selData
        this.selLiChange.emit(selData)
    }

}