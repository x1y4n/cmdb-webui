import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../service/cmdb-service.service';
declare var config: any;
declare var cookie: any;


@Component({

    selector: 'cmdb-nav',
    templateUrl: './../view/cmdb-nav.component.html'
})
export class CmdbNavComponent implements OnInit {

    userName: string

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) { }

    ngOnInit() {
        this.userName = this.CmdbService.getUserName()
        console.log('this.userNAm' + this.userName)

    }
    @Input()
    url: string
    @Input()
    id: any

    @Input()
    tabs: any[] = [{
        name: '模型管理',
        // icon:'fa fa-area-chart',
        link: 'business'
    }, {
        name: '关系管理',
        // icon:'fa fa-tv',
        link: 'rela-main'
    },
    {
        name: '图标管理',
        // icon:'fa fa-tv',
        link: 'icon-main'
    },
    {
        name: '拓扑管理',
        // icon:'fa fa-tv',
        link: 'topo-main'
    },
        //{
        //     name:'告警',
        //     icon:'fa fa-bell-o',
        //     link:'alarm'
        // },{
        //     name:'组件',
        //     icon:'fa fa-sitemap',
        //     link:'appprogram'
        // },{
        //     name:'配置',
        //     icon:'fa fa-gear',
        //     link:'config'
        // }
    ]


}