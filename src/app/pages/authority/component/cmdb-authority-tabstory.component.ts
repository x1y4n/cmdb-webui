import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare let config: any;
declare var toastr: any;
declare var $: any
declare var swal: any

@Component({
    selector: 'cmdb-authority-tabstory',
    templateUrl: './../view/cmdb-authority-tabstory.component.html',
    styleUrls: ['../view/style.css']
})
export class CmdbAuthorityTabstoryComponent implements OnChanges {

    //显示tab内页
    @Input()
    show: string = '1'

    //新建编辑标签data
    state: string = ''
    newOrEditLabel: any = {}

    //当前labelKind信息
    @Input()
    selectKind: any = {}

    //是否显示操作
    doShow: Array<boolean> = [true, true]
    //传给table信息 表头 内容
    thData: Array<any> = [{
        name: '标签名',
        value: 'labelName'
    }, {
        name: '标签规则',
        value: 'rule'
    }, {
        name: '备注',
        value: 'description'
    }]
    @Input()
    LabelInKind: Array<any> = []

    //页面高度
    pageHeight: string
    tabHeight: number
    //改动后通知父刷新数据
    @Output()
    changes: EventEmitter<any> = new EventEmitter<any>()
    constructor(private CmdbService: CmdbService) { }

    ngOnInit() {
        // 页面监听
        this.tabHeight = document.documentElement.clientHeight - 135

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = (document.documentElement.clientHeight - 80) + 'px'
                this.tabHeight = document.documentElement.clientHeight - 135
                console.log(this.pageHeight);
            });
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
    ngOnChanges() {

    }

    //新建编辑 标签
    newOrEditLabels(datas: any, ind?: number) {
        if (ind == 1) {
            //新建
            this.state = '新建'
            this.newOrEditLabel = {
                "description": "",
                "labelKind": this.selectKind['labelKindName'],
                "labelName": "",
                "rule": ""
            }
        } else {
            $('#newOrEditLabel').modal('show')
            this.state = '编辑'
            this.newOrEditLabel = JSON.parse(JSON.stringify(datas))
        }
    }

    //删除 标签 labelID
    getRemoveRow(datas: any) {
        let curThis = this
        swal({
            title: '确认删除该标签吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'authorityLabel/deleteLabel.do?labelID=' + datas.labelID
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data.code == '000000') {
                            swal("删除成功", "", "success");
                            curThis.changes.emit(curThis.selectKind)
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    })
                } else {
                    return
                }
            });
    }
    //保存 标签
    saveLabel() {
        let url = ''
        let params = ''
        if (this.newOrEditLabel.labelName == '') {
            toastr["warning"]('标签名称不可为空', '提示：');
            return
        }
        if (this.state == '新建') {
            url = 'authorityLabel/addLabel.do?'
            params = 'labelInfo=' + JSON.stringify(this.newOrEditLabel)
        } else {
            url = 'authorityLabel/modifyLabel.do?'
            params = 'labelInfo=' + JSON.stringify(this.newOrEditLabel)
        }
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data.code == '000000') {
                swal("保存成功", "", "success");
                $('#newOrEditLabel').modal('hide')
                this.changes.emit(this.selectKind)
            } else {
                swal("保存失败", data.message, "error")
            }
        })
    }
    cancel() {
        this.newOrEditLabel = {}
    }
}