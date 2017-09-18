import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({

    templateUrl: './../view/page-main.component.html'
})
export class PageMainComponent implements OnInit {

    minHeight: string

    show: boolean;

    id: string = ''

    userid: string;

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

    ngAfterViewInit() {

    }


}