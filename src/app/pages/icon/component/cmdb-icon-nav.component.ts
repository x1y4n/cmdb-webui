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

    //获取所有icon
    allIcon: Array<any>

    //第一个组名
    firstUnit: string

    //tab切换发送给父
    @Output()
    tabChange: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {
        this.getAllIcon()
        if (this.firstUnit && this.firstUnit != '' && this.firstUnit != undefined)
            this.tabClick(this.firstUnit)
    }

    //获取所有图标组及图标 带关键字或者不带
    getAllIcon(keyword?: string) {
        keyword == undefined ? keyword = '' : keyword
        let url = 'moduleImage/getModuleImageList.do?imageName=' + keyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allIcon = data['data']
                this.firstUnit = this.allIcon[0]['unit']
            }
        })
    }

    //点击切换tab发送给父
    tabClick(tabInfo: string) {
        this.tabChange.emit(tabInfo)
    }

    //新建图标组
    newIcon() {

    }

    //导入图标
    inIcon() {

    }

    //导出图标
    outIcon() {

    }


    //保存新icon组
    saveIconGounp(name: string) {
        console.log(name)
    }
}