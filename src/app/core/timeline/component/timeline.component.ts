import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
@Component({
    selector: 'time-line',
    templateUrl: '../view/timeline.component.html',
    styleUrls: ['../view/style.css']
})
export class TimelineComponent implements OnInit {

    //接受时间轴数据
    @Input()
    timelineData: Array<any> = []

    isShow: boolean = true

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {
        // console.log('this.timelineData');
        // console.log(this.timelineData);
        
    }

  


}  