import { Component, OnInit, OnChanges, OnDestroy, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
declare var CodeMirror: any
declare var $: any
@Component({
    selector: 'cron',
    templateUrl: './../view/cron.component.html',
    styleUrls: ['../view/style.css']
})
export class CronComponent implements OnInit, OnDestroy {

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

        $('#ifm').css('height', '360px')
        $('#cron').css('height', '350px')
        let curThis = this;
        sessionStorage['cronTime'] = '* * * * * ?'
        window.addEventListener("storage", function () {
            curThis.schedule = sessionStorage['cronTime']
            curThis.cronChange.emit(curThis.schedule)
            $('#ifm').css('height', '0px')
            $('#cron').css('height', '0px')
            let ifm = $('#ifm');
            ifm.src = "";
        });

    }


    //时间控件展示与隐藏
    showTime() {
        $('#ifm').css('height', '360px')
        $('#cron').css('height', '350px')
    }

    ngOnDestroy() {
        //把iframe指向空白页面，这样可以释放大部分内存。 
        $('#ifm').src = 'about:blank';
        //     try {
        //         $('iframe').contentWindow.document.write('');
        //         $('iframe').contentWindow.document.clear();
        //     } catch (e) { }
        //     //把iframe从页面移除 
        //     $('iframe').parentNode.removeChild($('iframe'));
        // }




    }
}