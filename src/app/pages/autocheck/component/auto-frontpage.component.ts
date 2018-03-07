import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
    selector: 'auto-frontpage',
    templateUrl: './../view/auto-frontpage.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoFrontPageComponent implements OnInit {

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

    // 点击任务表格行显示任务详情
    showDetail(data: any) {
        this.router.navigate(['auto-inside-detail', data], { relativeTo: this.route.parent })
    }

}
