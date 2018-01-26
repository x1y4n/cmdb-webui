import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, AfterViewInit, ChangeDetectorRef, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';

declare var $: any;
@Component({
    selector: 'multi-select',
    templateUrl: './../view/multiselect.compontent.html',
    styleUrls: ['./style.css']
})


export class MultiselectComponent implements OnInit, AfterViewInit, OnChanges {

    //选中option
    selOption: Array<any> = []

    //所有表头
    @Input()
    allRow: Array<any> = []

    //向父组件发送每次改变
    @Output()
    selected: EventEmitter<any> = new EventEmitter<any>();

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService, private cdr: ChangeDetectorRef) {

    }


    ngOnInit() {
        this.initData()
        this.getData()

    }
    initData() {
        $(document).ready(function () {
            $('.mt-multiselect').multiselect({
                templates: {
                    button: '<span class="multiselect dropdown-toggle" data-toggle="dropdown" style="opacity:0; width:25px; height:30px;"></span>',
                    // button: "<img src='resource/login/bg.png' data-toggle='dropdown'/>"
                },
                enableClickableOptGroups: true,
                nonSelectedText: ''
            })

        });
        window.onload = function () {
            $('.mt-multiselect').multiselect({
                templates: {
                    button: '<span class="multiselect dropdown-toggle" data-toggle="dropdown" style="opacity:0; width:25px; height:30px;"></span>',
                    // button: "<img src='resource/login/bg.png' data-toggle='dropdown'/>"
                },
                enableClickableOptGroups: true,
                nonSelectedText: ''
            })
        }
    }

    ngAfterViewInit() {
        // this.initData()
        // this.getData()
        // setTimeout(() => {
        //     $('.mt-multiselect').multiselect('rebuild');
        // }, 1000);

        // this.cdr.detectChanges();

    }
    getData() {
        var curThis = this
        $('.mt-multiselect').multiselect('select', '名称', true);
        $('.mt-multiselect').multiselect('select', '标签', true);
        $('.mt-multiselect').multiselect('select', '配置类型', true);
        $('.mt-multiselect').multiselect('select', '所属维护组', true);
        $('.mt-multiselect').multiselect('select', '更新时间', true);
        $('.mt-multiselect').multiselect().on('change', function (option: any) {
            let curSel: Array<any> = []
            this.selOption = $('.mt-multiselect option:selected')
            for (let sel of this.selOption) {
                curSel.push(sel.value)
            }
            if (curSel.indexOf('名称') == -1) {
                let arr = curSel
                curSel.splice(0, 0, '名称')
            }
            curThis.selected.emit(curSel)
        })
    }


    ngOnChanges() {
        var curThis = this
        if (this.allRow.length > 0) {
            setTimeout(() => {
                // $('.multiselect').css('width', '5px');
                // $('.multiselect').css('opacity', '0');
                // $('.multiselect').css('overflow', 'hidden');
                $('.mt-multiselect').multiselect('rebuild');
                this.initData()
                this.getData()
            }, 1000);
            let curSel: Array<any> = ['名称', '标签', '配置类型', '所属维护组', '更新时间']
            curThis.selected.emit(curSel)
            console.log(this.allRow)
        }
    }
}