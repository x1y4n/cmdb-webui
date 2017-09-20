import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
@Component({
    selector: 'cmdb-rela-nav',
    templateUrl: './../view/cmdb-rela-nav.component.html',
    styles: [`
    
    `]
})
export class CmdbRelaNavComponent implements OnInit {

    allRela: Array<any> = []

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

    //删除关系
    delRela(id: any) {
        if (confirm('确定要删除该关系吗？')) {
            let url = 'ralationship/deleteRalationshipType.do?'
            let param = 'ralationshipTypeID=' + id
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    alert('删除关系成功')
                } else {
                    alert(data['massage'])
                }
            })
        } else {
            return false
        }
    }

    //新建关系
    newRela(){

    }


}