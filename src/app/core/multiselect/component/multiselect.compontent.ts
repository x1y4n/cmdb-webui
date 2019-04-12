// import '../../../../../resource/global/plugins/bootstrap/js/bootstrap.min.js'
import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, AfterViewInit, ChangeDetectorRef, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';

require('../../../../../resource/global/plugins/bootstrap/js/bootstrap.min.js')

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
    @Input()
    ismaintain: boolean
    //向父组件发送每次改变
    @Output()
    selected: EventEmitter<any> = new EventEmitter<any>();

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService, private cdr: ChangeDetectorRef) {

    }


    ngOnInit() {
        this.initData()
        this.getData()
        // this.addCICode()
        console.log("this.allRow", this.allRow)

    }

    addCICode() {
        let CICodeRow = { attributesName: "CICode" }
        this.allRow.push(CICodeRow)
    }
    initData() {
        // $(document).ready(function () {
        $('.mt-multiselect').multiselect({
            templates: {
                button: '<span class="multiselect dropdown-toggle" data-toggle="dropdown" style="opacity:0; width:25px; height:30px;"></span>',
                // button: "<img src='resource/login/bg.png' data-toggle='dropdown'/>"
            },
            enableClickableOptGroups: true,
            nonSelectedText: ''
        })

        // });
        $(".btn-group>.dropdown-menu").css('height', '150px')
        $(".btn-group>.dropdown-menu").css('overflow-y', 'auto')
    }

    ngAfterViewInit() {

    }
    getData() {
        var curThis = this

        if (curThis.ismaintain) {
            // 默认显示前七个 不到7个显示全部
            $('.mt-multiselect').multiselect('select', '名称', true)
            $('.mt-multiselect').multiselect('select', '标签', true);
            if (this.allRow.length > 6) {
                for (let i = 1; i < 7; i++) {
                    $('.mt-multiselect').multiselect('select', this.allRow[i]['attributesName'], true);
                }
            } else {
                for (let row of this.allRow) {
                    $('.mt-multiselect').multiselect('select', row['attributesName'], true);
                }
            }
        } else {
            for (let row of this.allRow) {
                $('.mt-multiselect').multiselect('select', row['attributesName'], true);
            }
        }

        $('.mt-multiselect').multiselect().on('change', function (option: any) {
            let curSel: Array<any> = []
            this.selOption = $('.mt-multiselect option:selected')
            for (let sel of this.selOption) {
                curSel.push(sel.value)
            }
            if (curSel.indexOf('名称') == -1) {
                let arr = curSel
                $('.mt-multiselect').multiselect('select', '名称', true);
                curSel.splice(0, 0, '名称')
            }
            if (curSel.indexOf('标签') == -1) {
                let arr = curSel
                $('.mt-multiselect').multiselect('select', '标签', true);
                curSel.splice(1, 0, '标签')
            }
            curThis.selected.emit(curSel)
        })
    }


    ngOnChanges() {
        var curThis = this
        this.addCICode()
        if (this.allRow.length > 0) {
            setTimeout(() => {
                // $('.multiselect').css('width', '5px');
                // $('.multiselect').css('opacity', '0');
                // $('.multiselect').css('overflow', 'hidden');
                $('.mt-multiselect').multiselect('rebuild');
                this.initData()
                this.getData()
            }, 1000);
            let curSel: Array<any> = []
            if (curThis.ismaintain) {
                curSel = ['名称', '标签']
                if (this.allRow.length > 6) {
                    for (let i = 2; i < 7; i++) {
                        curSel.push(this.allRow[i]['attributesName'])
                    }
                } else {
                    for (let row of this.allRow) {
                        curSel.push(row['attributesName'])
                    }
                }
            } else {
                for (let row of this.allRow) {
                    curSel.push(row['attributesName'])
                }
            }



            curThis.selected.emit(curSel)
            console.log(this.allRow)
        }
    }
}