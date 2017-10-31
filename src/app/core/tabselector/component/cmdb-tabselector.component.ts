import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
@Component({
    selector: 'cmdb-tabselector',
    templateUrl: '../view/cmdb-tabselector.component.html',
    styleUrls: ['./style.css']
})
export class CmdbTabselectorComponent implements OnInit {


    @Output()
    selOption: EventEmitter<any> = new EventEmitter<any>()


    //全部下拉数据
    @Input()
    all: Array<any> = []
    //初始化带过来的已经选中
    @Input()
    seled: Array<any> = []

    //选中role
    selRole: any = []

    @Input()
    selTitle: string = ''
    @Input()
    title: string = ''

    @Input()
    param1: string = ''
    @Input()
    param2: string = ''

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {
        this.selRole = ''
    }


    //选中option
    addOption() {
        console.log(this.selRole)
        for (let tab of this.seled) {
            if (tab[this.param2] == this.selRole) {
                this.selRole = ''
                return false
            }
        }

        for (let role of this.all) {
            if (role[this.param2] == this.selRole) {
                this.seled.push(role)
                console.log(this.seled)
                this.selOption.emit(this.seled)
                console.log(this.seled)
                this.selRole = ''
                return false
            }
        }
        this.selRole = ''

    }

    delSelTab(params: any) {
        for (let i = 0; i < this.seled.length; i++) {
            if (this.seled[i][this.param2] == params[this.param2]) {
                this.seled.splice(i, 1)
                this.selOption.emit(this.seled)
                this.selRole = ''
                return
            }
        }
    }


}  