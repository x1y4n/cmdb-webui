import { Component, OnInit, OnChanges, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
declare var CodeMirror: any
declare var $: any
@Component({
    selector: 'cron',
    templateUrl: './../view/cron.component.html',
    styleUrls: ['../view/style.css']
})
export class CronComponent implements OnInit {

    schedule: string

    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) {

    }

    ngOnInit() {

        $('#ifm').css('height', '360px')
        let curThis = this;
        window.addEventListener("storage", function () {
            curThis.schedule = sessionStorage['cronTime']
        });

    }


    //时间控件展示与隐藏
    showTime() {
        // $('#ifm').css('height', '360px')
    }
    //cron时间选择
    getCron() {

        // $('#ifm').css('height', '0px')
    }


}
