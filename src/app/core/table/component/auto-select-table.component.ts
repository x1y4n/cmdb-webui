import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FileUploader, FileSelectDirective } from 'ng2-file-upload';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
import { concat } from 'rxjs/operator/concat';
declare var $: any;
declare var toastr: any;

@Component({
    selector: 'auto-select-table',
    templateUrl: './../view/auto-select-table.component.html',
    styleUrls: ['./style.css']
})
export class AutoSelectTableComponent implements OnInit {


    //传入表头 name param
    @Input()
    th: Array<any> = []

    //是否支持多选
    @Input()
    multiple: boolean

    //全选
    allCheck: boolean = false

    //表格数据
    @Input()
    datas: Array<any> = []

    //选中数据传给父
    @Output()
    selectChange: EventEmitter<any> = new EventEmitter<any>()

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
        //拼接表格数据添加select字段
        if (!this.multiple) {
            for (let data of this.datas) {
                data.select = false
            }
        }
        this.allCheck = false
    }

    // 选中 @parm:'all' 全选
    checkRow(row?: any) {
        if (row == 'all') {
            // 全选
            if (this.allCheck) {
                for (let data of this.datas) {
                    data.select = true
                    this.selectChange.emit(this.datas)
                }
            } else {
                for (let data of this.datas) {
                    data.select = false
                    this.selectChange.emit([])
                }
            }
        } else {
            if (this.multiple) {
                //多选
                let arr = []
                for (let data of this.datas) {
                    if (data.select) {
                        arr.push(data)
                    }
                }
                this.selectChange.emit(arr)
            } else {
                //单选
                for (let data of this.datas) {
                    if (data.select) {
                        if (row.id == data.id) {
                            this.selectChange.emit(data)
                        } else {
                            data.select = false
                        }
                    }
                }
            }
            // 拼数据  { name: '', selected: false, id: 1 }
        }
    }

    choseMachine: EventEmitter<any> = new EventEmitter<any>()

    requireMachin() {
        this.choseMachine.emit("close")
    }

}