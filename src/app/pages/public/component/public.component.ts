import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { keysPipe } from '../public.pipe'
declare var toastr: any;
declare var config: any;
declare var $: any;
declare var swal: any;


@Component({
    selector: 'public',
    templateUrl: './../view/public.component.html',
    styleUrls: ['../view/style.css']
})
export class PublicComponent implements OnInit, OnChanges {
    //页面的高度自适应
    pageHeight: number
    tabHeight: number

    // 查询关键字
    keyword: string = ''

    // 结果
    result: Array<any> = []

    // 分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 20
    selectPage: number = 1
    totalNumber: number = 1

    insDetail: any = {}

    // 当前实例
    curIns: any = {}

    constructor(
        private CmdbService: CmdbService,
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit() {
        this.pageHeight = document.documentElement.clientHeight - 105
        this.tabHeight = document.documentElement.clientHeight - 145

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 105
                this.tabHeight = document.documentElement.clientHeight - 145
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
        this.route.queryParams.subscribe(keywords => {
            console.log(keywords.keywords)
            this.keyword = keywords.keywords
            this.queryES()
        })

        let curThis = this
        setTimeout(() => {
            curThis.insDetail = $('#insDetail').dialog({
                autoOpen: false,
                height: 700,
                width: 1000,
                modal: 0,
                draggable: !0,
                resizable: !0
            })
        }, 100);

    }

    // 全局搜索查询
    queryES() {
        let url = 'es/search.do?'
        let params = 'queryItem=' + this.keyword + '&pageNum=' + this.selectPage + '&pageSize=' + this.pageLength
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data.code == '000000') {
                this.result = data.data.resultSet
                this.totalPage = data.data.pageCount
                this.curPage = data.data.pageNum
                this.totalNumber = data.data.resultCount
            }
        })
    }

    // 分页
    pageChange(selectPage: any) {
        if (selectPage != undefined && Number(selectPage) != this.selectPage) {
            this.selectPage = Number(selectPage);
            this.queryES()

        }
    }

    // 跳转详情
    showDetail(res: any) {
        console.log(res)
        // 查出是实例停在原处弹框 mouduleInstance
        // if (res._TYPE_ == 'mouduleInstance') {
        this.curIns = res
        this.insDetail.dialog('open')
        // } else if (res._TYPE_ == 'maintainGroup') {
        // 维护组跳到维护
        // this.router.navigate(['maintain'], { queryParams: { type: 'GS' }, relativeTo: this.route.parent })
        // this.CmdbService.setResult(res)
        // } else if (res._TYPE_ == 'consumeGroup') {
        //     this.router.navigate(['consume'], { queryParams: { type: 'GS' }, relativeTo: this.route.parent })
        //     this.CmdbService.setResult(res)
        // }

    }
    ngOnChanges() {

    }

}