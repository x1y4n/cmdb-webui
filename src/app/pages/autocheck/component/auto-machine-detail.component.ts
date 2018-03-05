import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
    selector: 'auto-mechine-detail',
    templateUrl: './../view/auto-machine-detail.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoMachineDetailComponent implements OnInit {

    // 传给子表头
    th: Array<any> = []

    // 选中脚本详情小框宽度
    width: string = '0%';

    constructor(private route: ActivatedRoute) {

    }

    ngOnInit() {

        // this.route.firstChild.params.subscribe(params => {
        //     this.id = params['id'] || params['params'].split('%%')[0];
        //     this.route.params.subscribe(params1 => {
        //         this.userid = params1['id'];
        //     })
        // })
        // this.minHeight = screen.height - 190 + 'px'

    }
    // 显示机器下选中脚本的历史记录
    showShellDetail(row: any) {
        this.width = '42%';
    }
    // 手动收起历史记录小框
    toggle() {
        this.width = '0%';
    }

}
