import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../service/cmdb-service.service';
declare var echarts: any;
declare var $: any;

@Component({

    selector: 'Cmdb-dashboard',
    templateUrl: './../view/cmdb-dashboard.component.html'

})
export class CmdbDashboardComponent implements OnInit, AfterViewInit, OnChanges {
    @Input()
    aClass: string = ''

    @Input()
    iClass: string = ''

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