import { Component, OnInit, OnChanges, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
declare var CodeMirror: any
declare var $: any
@Component({
    selector: 'cron',
    templateUrl: './../view/cron.component.html',
    styleUrls: ['../view/style.css']
})
export class CronComponent implements OnInit {

    @Input()
    schedule: string

    @Output()
    cronChange: EventEmitter<any> = new EventEmitter<any>()

    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) {

    }

    ngOnInit() {

        $('#cron').css('height', '0px')
        let curThis = this;
        sessionStorage['cronTime'] = '* * * * * ?'
        window.addEventListener("storage", function () {
            curThis.schedule = sessionStorage['cronTime']
            curThis.cronChange.emit(curThis.schedule)
            $('#cron').css('height', '0px')
        });

    }


    //时间控件展示与隐藏
    showTime() {
        $('#cron').css('height', '360px')
    }



}
