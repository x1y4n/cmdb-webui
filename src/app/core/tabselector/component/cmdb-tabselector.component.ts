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

    @Input()
    tabss: Array<any> = []

    @Output()
    selOption: EventEmitter<any> = new EventEmitter<any>()


    //全部角色
    allRole: Array<any> = []

    //选中role
    selRole: any = []

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {
        this.getAllRole()
    }


    //选中option
    addOption() {
        console.log(this.selRole)
        for (let j = 0; j < this.tabss.length; j++) {
            if (this.selRole == this.tabss[j]['RoleID']) {
                //有重复贴纸
                return false
            } else {
                for (let i = 0; i < this.allRole.length; i++) {
                    if (this.allRole[i]['RoleID'] == this.selRole) {
                        this.tabss.push(this.allRole[i])
                        this.selOption.emit(this.tabss)
                    }
                }
            }
        }
    }

    delSelTab(params: any) {
        for (let i = 0; i < this.tabss.length; i++) {
            if (this.tabss[i].RoleID == params['RoleID']) {
                this.tabss.splice(i, 1)
                this.selOption.emit(this.tabss)
            }
        }
    }

    //获取所有role
    getAllRole() {
        let url = 'attributesGroup/getRole.do?attributesGroupID=' + ''
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRole = data['data']
            }
        })
    }

}  