import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';

@Component({

    selector: 'auto-main',
    templateUrl: './../view/auto-main.component.html',
    styleUrls: ['./style.css']
})
export class AutoMainComponent implements OnInit {

    ngOnInit() {

    }

}
