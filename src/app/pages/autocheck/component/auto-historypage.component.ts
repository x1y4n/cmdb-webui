import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Route } from '@angular/router/src/config';
@Component({
    selector: 'auto-history',
    templateUrl: './../view/auto-historypage.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoHistoryPageComponent implements OnInit {

    //查找机器信息关键字
    keyword: string = ''

    constructor(private route: ActivatedRoute, private router: Router) {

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

    //查找机器列表 
    searchMachine() {

    }

    //点击行显示机器下脚本详情
    showDetail(data: any) {
        this.router.navigate(['auto-machine-detail', data], { relativeTo: this.route.parent })
    }

}
