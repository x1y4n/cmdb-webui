import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
declare var $: any;
declare var toastr: any;

@Component({
    selector: 'auto-detail-table',
    templateUrl: './../view/auto-detail-table.component.html',
    styleUrls: ['./style.css']
})
export class AutoDetailTableComponent implements OnInit {

    //传入表头 [{name:中文，param:chinese}]
    @Input()
    th: Array<any> = []

    @Input()
    tableData: Array<any> = []

    //单击表一行传出该行数据
    @Output()
    rowChange: EventEmitter<any> = new EventEmitter<any>()



    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {
      
    }
    ngOnChanges(changes: SimpleChanges) {

    }

    //选中行
    selectRow(row: any) {
        this.rowChange.emit(row)
    }



}