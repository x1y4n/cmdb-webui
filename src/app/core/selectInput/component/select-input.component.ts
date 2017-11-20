import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
declare var $: any;
@Component({
    selector: 'select-input',
    templateUrl: './../view/select-input.component.html',
    styleUrls: ['./style.css']
})
export class SelectInputComponent implements OnInit {



    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {
        $(document).ready(function () {
            $('#multiple').select2()

        });

    }
    ngOnChanges(changes: SimpleChanges) {

    }



}