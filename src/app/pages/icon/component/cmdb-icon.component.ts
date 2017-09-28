import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare var config: any;
declare var $: any;
@Component({
    selector: 'cmdb-icon',
    templateUrl: './../view/cmdb-icon.component.html',
    styles: [`
    
    `]
})
export class CmdbIconComponent implements OnInit {

    //接收父传递的tab和关键字结果
    @Input()
    tabInfo: string


    //图片信息
    allIcon: Array<any>
    //为了方便组内信息单独拎出来
    iconInUnit: Array<any>

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {
        this.getAllIcon()

    }

    ngOnInit() {
    }

    //nav改变传递moduleID显示相应模型数据
    ngOnChanges() {
        $('.searBar').innerHTML = ''
        if (this.tabInfo == '' || this.tabInfo == undefined) {
            this.getAllIcon()
        } else {
            for (let i in this.allIcon) {
                if (this.allIcon[i]['imageGroupID'] == this.tabInfo) {
                    this.iconInUnit = this.allIcon[i]['Children']
                }
            }
        }
    }


    //获取所有图标组及图标
    getAllIcon(keyword?: string) {
        if (keyword && keyword != undefined) {
            let url = 'moduleImage/getModuleImageList.do?imageName=' + keyword + '&imageGroupID=' + this.tabInfo
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.iconInUnit = data['data'][0]['Children']
                }
            })
        } else {
            let url = 'moduleImage/getModuleImageList.do?imageName=' + ''
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allIcon = data['data']
                    this.iconInUnit = this.allIcon[0]['Children']
                }
            })
        }
    }

}