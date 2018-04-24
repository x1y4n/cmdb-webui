import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { RelaService } from '../rela-service.service'

declare var swal: any;
declare var $: any;
declare var toastr: any;
@Component({
    selector: 'cmdb-rela-nav',
    templateUrl: './../view/cmdb-rela-nav.component.html',
    styleUrls: ['./style.css']
})
export class CmdbRelaNavComponent implements OnInit {

    //all关系数据
    allRela: Array<any> = []
    //新建关系
    newRela: object = {}
    //选择的关系
    selectRela: any = {}

    // 修改的关系名字
    saveRelaName: string = ''

    //页面监听
    pageHeight: number


    //是否超级管理员
    isSuperAdmin: string = 'false'
    constructor(private router: Router, private RelaService: RelaService, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }

    ngOnInit() {
        this.isSuperAdmin = this.CmdbService.getIsAdmin()
        this.getAllRela()
        this.pageHeight = document.documentElement.clientHeight - 105

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                // console.log('ddd' + document.documentElement.clientHeight );
                this.pageHeight = document.documentElement.clientHeight - 105
                // console.log(this.pageHeight);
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
        this.RelaService.getSaveRela().subscribe(data => {
            this.saveRelaName = data
            console.log('保存的关系' + data)
            this.getAllRela()
        })


    }

    //获取所有关系类型
    getAllRela() {
        let url = 'ralationship/getRalationshipTypeList.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRela = data['data']
                if (this.saveRelaName == '') {
                    this.selectRela = this.allRela[0]
                    this.RelaService.setSelRela(this.selectRela)
                } else {
                    for (let rela of this.allRela) {
                        if (rela.ralationshipTypeName == this.saveRelaName) {
                            this.selectRela = rela
                            this.RelaService.setSelRela(this.selectRela)
                        }
                    }
                }
            }
        })
    }



    //删除关系
    delRela(id: any) {
        let curThis = this
        swal({
            title: '确定删除此模型吗？',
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
                    let url = 'ralationship/deleteRalationshipType.do?'
                    let param = 'ralationshipTypeID=' + id
                    curThis.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除成功", "", "success");
                            curThis.getAllRela()
                        } else {
                            swal("删除失败", data.message, "error");

                        }
                    })

                } else {
                    return
                }
            });
    }

    //新建关系
    addRela() {
        this.RelaService.setSelRela('new')
        this.saveRelaName = ''
    }


    //选择的关系
    selRela(rela: any) {
        this.selectRela = rela
        this.RelaService.setSelRela(this.selectRela)
    }

}