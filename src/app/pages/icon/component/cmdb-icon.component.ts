import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
@Component({
    selector: 'cmdb-icon',
    templateUrl: './../view/cmdb-icon.component.html',
    styles: [`
    
    `]
})
export class CmdbIconComponent implements OnInit {
    ngOnInit() {
    }

    //查询图片
    searchIcon(name:string){
        console.log(name)
    }
}