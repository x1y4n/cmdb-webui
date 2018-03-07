import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
declare var CodeMirror: any
declare var $: any
@Component({
    selector: 'auto-inside-detail',
    templateUrl: './../view/auto-inside-detail.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoInsideDetailComponent implements OnInit {

    //所选脚本id
    id: any

    //传给表 表头
    th: Array<any> = [
        {
            name: '机器IP',
            param: 'iP'
        },
        {
            name: '机器名',
            param: 'hostName'
        },
        {
            name: '下发状态',
            param: 'result'
        },
        {
            name: '开始时间',
            param: 'startTime'
        },
        {
            name: '结束时间',
            param: 'endTime'
        },
        {
            name: '耗时',
            param: 'actionTime'
        }
    ]



    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) {

    }

    ngOnInit() {
        this.id = this.route.params['value']['id']


    }


}
