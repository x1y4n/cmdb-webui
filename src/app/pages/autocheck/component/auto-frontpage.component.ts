import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { AutoService } from '../auto-service.service'
@Component({
    selector: 'auto-frontpage',
    templateUrl: './../view/auto-frontpage.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoFrontPageComponent implements OnInit {

    //任务列表
    allTaskList: Array<any> = []

    constructor(private route: ActivatedRoute, private router: Router, private cmdbService: CmdbService, private autoService: AutoService) {

    }

    ngOnInit() {
        this.getAllTask()
    }


    //首页任务列表
    getAllTask() {
        let url = 'autoFindInstance/queryAutoFindinfo.do?'
        let param = 'findName=' + ''
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code == '000000') {
                this.allTaskList = data.data
            }
        })
    }

    // 点击任务表格行显示任务详情
    showDetail(data: any) {
        this.router.navigate(['auto-inside-detail', data.findInstanceID], { relativeTo: this.route.parent })
        this.autoService.setTaskInfo(data)
    }

}
