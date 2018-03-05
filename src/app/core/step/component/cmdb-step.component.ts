import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare let config: any;
declare var toastr: any;
declare var $: any
@Component({
    selector: 'cmdb-step',
    templateUrl: './../view/cmdb-step.component.html',
    styleUrls: ['../view/style.css']
})
export class CmdbStepComponent implements OnChanges, OnInit {

    @Input()
    stepInd: number

    constructor(private CmdbService: CmdbService) { }

    ngOnInit() {

    }

    ngOnChanges() {

    }



}