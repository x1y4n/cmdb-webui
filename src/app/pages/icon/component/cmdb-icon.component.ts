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

    //接收父传递的tab
    @Input()
    tabInfo: string;

    //图片信息
    allIcon: Array<any>
    //为了方便组内信息单独拎出来
    iconInUnit: Array<any>

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }

    ngOnInit() {
    }

    //nav改变传递moduleID显示相应模型数据
    ngOnChanges() {
        this.iconInUnit = []
        if (this.tabInfo && this.tabInfo != undefined) {
            console.log('子' + this.tabInfo)
            for (let i in this.allIcon) {
                if (this.allIcon[i]['unit'] == this.tabInfo) {
                    this.iconInUnit = this.allIcon[i]['Children']
                    console.log(this.iconInUnit)
                }
            }
        }
    }

    //获取所有图标组及图标
    getAllIcon() {
        let url = 'moduleImage/getModuleImageList.do?imageName=' + ''
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allIcon = data['data']
            }
        })
    }

}