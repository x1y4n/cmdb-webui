import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({

    templateUrl: './../view/page-main.component.html',
    styles: [`
        .navTogg{
            margin-left:-170px
        }
    `]
})
export class PageMainComponent implements OnInit {

    minHeight: string

    show: boolean;

    id: string = ''

    userid: string;

    //nav收缩传递标志
    navToggle: any

    //传递navstyle
    navChange: boolean = true
    constructor(private route: ActivatedRoute) {

    }

    changeStyle(navChange: boolean) {
        this.navChange = navChange
    }

    navToggleFlag(navToggleFlag: any) {
        this.navToggle = navToggleFlag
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

    ngAfterViewInit() {

    }


}