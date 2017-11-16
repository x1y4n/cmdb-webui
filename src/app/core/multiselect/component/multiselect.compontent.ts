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
        // onChange: function (option: any, checked: any, select: any) {
        //         if (checked === true) {
        //             //action taken here if true
        //             console.log('Changed option ' + $(option).val() + '.');
        //         }
        //         else if (checked === false) {
        //             console.log('deselect')
        //         }
        //     };
    }
    initData() {
        $(document).ready(function () {
            $('.mt-multiselect').multiselect();

        });
        $('.mt-multiselect').multiselect({
            templates: {
                button: '<span class="multiselect dropdown-toggle" data-toggle="dropdown"> 请选择查询条件 </span>'
            },
            enableClickableOptGroups: true,

        })
    }

    ngAfterViewInit() {
        this.initData()
        this.getData()
        // this.cdr.detectChanges();

    }
    getData() {
        var curThis = this
        $('.mt-multiselect').multiselect().on('change', function (option: any) {
            // this.changeSel()
            let curSel: Array<any> = []
            this.selOption = $('.mt-multiselect option:selected')
            for (let sel of this.selOption) {
                curSel.push(sel.value)
            }
            curThis.selected.emit(curSel)
            // if (curSel.length > 4){
            //     alert('超过')

            // }else{

            // }
        })
    }


    ngOnChanges() {
        setTimeout(() => {
            $('.mt-multiselect').multiselect('rebuild');
        }, 1000);


        console.log(this.allRow)
    }
}