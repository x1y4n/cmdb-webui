import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';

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

    //tip
    flag: number = 0

    //页面监听
    pageHeight: number

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }

    ngOnInit() {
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

    }

    //获取所有关系类型
    getAllRela() {
        let url = 'ralationship/getRalationshipTypeList.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRela = data['data']
            }
        })
    }

    //input提示
    tip() {
        this.flag = 1
    }
    hideTip() {
        this.flag = 0
    }

    //删除关系
    delRela(id: any) {
        if (confirm('确定要删除该关系吗？')) {
            let url = 'ralationship/deleteRalationshipType.do?'
            let param = 'ralationshipTypeID=' + id
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("删除关系成功", "模型关系");
                    this.getAllRela()
                } else {
                    toastr["error"](data['message'], "模型关系");

                }
            })
        } else {
            return false
        }
    }

    //新建关系
    addRela() {
        this.newRela = {
            "ralationshipTypeName": "",
            "isSystemDefined": '0'
        }
    }

    //保存关系
    saveRela() {
        console.log(this.newRela)
        if (this.newRela['ralationshipTypeName'] == '' || !(/^[\u4e00-\u9fa5]+$/.test(this.newRela['ralationshipTypeName']))) {
            toastr["warning"]("请输入正确的关系名称", "模型关系");

        } else {
            let url = 'ralationship/addRalationshipType.do'
            let param = '&addJson=' + JSON.stringify(this.newRela)
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    $("#newRela").modal('hide')
                    toastr["success"]("新建关系成功", "模型关系");
                    this.getAllRela()
                } else {
                    toastr["error"](data['message'], "提示：");

                }
            })
        }
    }


}