import { Component, OnInit, OnDestroy, OnChanges,Input, EventEmitter, Output  } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare let config: any;
declare var $: any
declare var grafana: any
@Component({
    selector: 'cmdb-module-nav',
    templateUrl: './../view/cmdb-module-nav.component.html',
    styles:[`
        show{
            display:none
        }    
    `]
})
export class CmdbModuleNavComponent {
    subscription: Subscription
    dashboardUrl: any

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {
        
    }
     @Input()
    tabss: any[] = [{
        name:'业务应用层',
        // icon:'fa fa-area-chart',
        link:'business'
    },{
        name:'平台资源层',
        // icon:'fa fa-tv',
        link:'page-host'
    },
    {
        name:'虚拟资源层',
        // icon:'fa fa-tv',
        link:'page-host'
    },
    {
        name:'基础设施层',
        // icon:'fa fa-bell-o',
        link:'alarm'
    },{
        name:'机房',
        // icon:'fa fa-sitemap',
        link:'appprogram'
    },
    // {
    //     name:'配置',
    //     icon:'fa fa-gear',
    //     link:'config'
    // }
    ]
    toggleClass(index:any){
        $(`#${index}>ul`).toggle('show')
    }
    
}