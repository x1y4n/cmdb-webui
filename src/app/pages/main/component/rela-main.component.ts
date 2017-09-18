import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';

@Component({

    selector: 'rela-main',
    templateUrl: './../view/rela-main.component.html'
})
export class RelaMainComponent implements OnInit {
    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) { }

    ngOnInit() { }

    getStyles() {
        let styles: any = {
            'min-height': window.innerHeight - 119 + 'px'
        }
        return styles;
    }
}