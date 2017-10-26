import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
@Component({
    selector: 'cmdb-tabselector',
    templateUrl: '../view/cmdb-tabselector.component.html',
    // styleUrls: ['./style.css']
})
export class CmdbTabselectorComponent implements OnInit {

    @Input()
    allOption: Array<any> = []

    @Output()
    selOption: EventEmitter<any> = new EventEmitter<any>()

    tabss: Array<any> = []

    //选中role
    selRole: any = []

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {
    }

    //选中option
    addOption(opns: any) {
        console.log(this.selRole)
        this.tabss.push(this.selRole)
        this.selOption.emit(this.tabss)
    }

    delSelTab(id: number) {
        for (let i = 0; i < this.tabss.length; i++) {
            if (this.tabss[i].roleID == id) {
                this.tabss.splice(i, 1)
                this.selOption.emit(this.tabss)
            }
        }
    }

}  