import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FileUploader, FileSelectDirective } from 'ng2-file-upload';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
declare var $: any;
declare var toastr: any;

@Component({
    selector: 'cmdb-authority-table',
    templateUrl: './../view/cmdb-authority-table.component.html',
    styleUrls: ['./style.css']
})
export class CmdbAuthorityTableComponent implements OnInit {

    //表头数据
    @Input()
    thData: Array<any> = []

    //table数据
    @Input()
    tableData: Array<any> = []

    //是否显示操作
    @Input()
    doShow: Array<boolean> = [false, false]

    //是否显示序号
    @Input()
    showNum: boolean = true

    //编辑行的数据
    @Output()
    editRowData: EventEmitter<any> = new EventEmitter<any>()
    //删除行的数据
    @Output()
    removeRowData: EventEmitter<any> = new EventEmitter<any>()
    //双击传递行数据
    @Output()
    showDetailChange: EventEmitter<any> = new EventEmitter<any>()


    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {
        toastr.options = {
            "closeButton": true,
            "debug": true,
            "positionClass": "toast-bottom-right",
            "onclick": null,
            "showDuration": "1000",
            "hideDuration": "1000",
            "timeOut": "5000",
            "extendedTimeOut": "1000",
            "showEasing": "swing",
            "hideEasing": "linear",
            "showMethod": "fadeIn",
            "hideMethod": "fadeOut"
        }
    }
    ngOnChanges(changes: SimpleChanges) {

    }
    //编辑行
    editRow(data: any) {
        this.editRowData.emit(data)
    }
    //删除行
    removeRow(data: any) {
        this.removeRowData.emit(data)
    }
    //双击行
    showDetails(data: any) {
        this.showDetailChange.emit(data)
    }

}