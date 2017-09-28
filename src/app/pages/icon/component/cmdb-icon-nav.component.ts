import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare var $: any;
@Component({
    selector: 'cmdb-icon-nav',
    templateUrl: './../view/cmdb-icon-nav.component.html',
    styles: [`
    
    `]
})
export class CmdbIconNavComponent implements OnInit {

    //获取所有icon
    allIcon: Array<any>


    //新建组名
    name: string = ''

    //第一个id
    firstGroupID: any;

    //tab信息发送给父
    @Output()
    tabChange: EventEmitter<any> = new EventEmitter<any>()


    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {
    }
    ngOnInit() {
        this.getAllIcon()
    }

    //获取所有图标组及图标
    getAllIcon() {
        let url = 'moduleImage/getModuleImageList.do?imageName=' + ''
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allIcon = data['data']
                this.firstGroupID = this.allIcon[0]['imageGroupID']
                this.tabClick(this.firstGroupID)
            }
        })
    }



    //点击切换tab发送给父
    tabClick(tabInfo: string) {
        this.tabChange.emit(tabInfo)
    }


    //导入图标
    inIcon() {

    }

    //导出图标
    outIcon() {

    }


    //保存新icon组
    saveIconGounp() {
        if (this.name == '' || this.name == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.name))) {
            alert('请输入正确的图标组名')
        } else {
            let url = 'moduleImage/addModuleImageUnit.do?unitName=' + this.name
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    $('#newIconGounp').modal('hide')
                    alert('新建图标组成功')
                    this.getAllIcon()
                    this.name = ''
                } else {
                    alert(data['message'])
                }
            })
        }
    }
}