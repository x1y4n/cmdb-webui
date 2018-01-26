import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../service/cmdb-service.service';
declare var echarts: any;
declare var $: any;

@Component({

    selector: 'Cmdb-dashboard',
    templateUrl: './../view/cmdb-dashboard.component.html',
    styles: [`
    .detail{
            text-align: center;
    width: 92%;
    height: 40px;
    position: absolute;
    top: 25%;
    }
    `]

})
export class CmdbDashboardComponent implements OnInit, AfterViewInit, OnChanges {
    @Input()
    aClass: string = ''

    @Input()
    iClass: string = ''

    @Input()
    aStyle: string = ''

    @Input()
    title: string = ''

    @Input()
    count: string = ''


    constructor(private CmdbService: CmdbService) {

    }

    ngOnInit() {

    }

    ngAfterViewInit() {



    }


    ngOnChanges(changes: SimpleChanges) {

    }
}