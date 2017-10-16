import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare var $: any;
@Component({
    selector: 'cmdb-rela-nav',
    templateUrl: './../view/cmdb-rela-nav.component.html',
    styles: [`
    
    `]
})
export class CmdbRelaNavComponent implements OnInit {

    //all关系数据
    allRela: Array<any> = []
    //新建关系
    newRela: object = {}

    //tip
    flag: number = 0

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }

    ngOnInit() {
        this.getAllRela()
    }

    //获取所有关系类型
    getAllRela() {
        let url = 'ralationship/getRalationshipTypeList.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRela = data['data']
            }
        })
    }

    //input提示
    tip() {
        this.flag = 1
    }
    hideTip() {
        this.flag = 0
    }

    //删除关系
    delRela(id: any) {
        if (confirm('确定要删除该关系吗？')) {
            let url = 'ralationship/deleteRalationshipType.do?'
            let param = 'ralationshipTypeID=' + id
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    alert('删除关系成功')
                    this.getAllRela()
                } else {
                    alert(data['message'])
                }
            })
        } else {
            return false
        }
    }

    //新建关系
    addRela() {
        this.newRela = {
            "ralationshipTypeName": "",
            "isSystemDefined": 0
        }
    }

    //保存关系
    saveRela() {
        console.log(this.newRela)
        if (this.newRela['ralationshipTypeName'] == '' || !(/^[\u4e00-\u9fa5]+$/.test(this.newRela['ralationshipTypeName']))) {
            alert('请输入正确的关系名称')
        } else {
            let url = 'ralationship/addRalationshipType.do'
            let param = '&addJson=' + JSON.stringify(this.newRela)
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    $("#newRela").modal('hide')
                    alert('新建关系成功')
                    this.getAllRela()
                }
            })
        }
    }


}