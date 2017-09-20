import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
@Component({
    selector: 'cmdb-icon-nav',
    templateUrl: './../view/cmdb-icon-nav.component.html',
    styles: [`
    
    `]
})
export class CmdbIconNavComponent implements OnInit {
    ngOnInit() {
    }

    //新建图标组
    newIcon(){

    }

    //导入图标
    inIcon(){

    }

    //导出图标
    outIcon(){

    }

    //关键字查询
    searchIcon(param:string){

    }

    //保存新icon组
    saveIconGounp(name:string){
        console.log(name)
    }
}