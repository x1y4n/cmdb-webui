import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AutoService } from '../auto-service.service'
import { CmdbService } from '../../../core/service/cmdb-service.service'
declare var CodeMirror: any
declare var $: any
@Component({
    selector: 'auto-inside-detail',
    templateUrl: './../view/auto-inside-detail.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoInsideDetailComponent implements OnInit {

    //所选任务id
    id: any

    //所选任务信息
    datas: any = {}

    //任务下机器列表
    machineList: Array<any> = []

    //传给表 表头
    th: Array<any> = [
        {
            name: '机器IP',
            param: 'ip'
        },
        {
            name: '机器名',
            param: 'hostName'
        },
        {
            name: 'ciCode',
            param: 'ciCode'
        },
        {
            name: '下发状态',
            param: 'state'
        },
        {
            name: '开始时间',
            param: 'startTime'
        },
        {
            name: '结束时间',
            param: 'endTime'
        },
        {
            name: '耗时',
            param: 'actionTime'
        }
    ]



    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private autoService: AutoService,
        private cmdbService: CmdbService
    ) {

    }

    ngOnInit() {
        this.id = this.route.params['value']['id']
        this.datas = this.autoService.getTaskInfo()
        this.getMachineList()
        console.log(this.datas)
    }
    //获取任务中机器列表
    getMachineList() {
        let url = 'autoFindPCList/queryPCListByFindInstanceID.do?'
        let param = 'findInstanceID=' + this.id
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code == '000000') {
                this.machineList = data.data
            }
        })
    }


    // 跳到编辑任务界面
    editTask() {
        this.router.navigate(['auto-front-detail', this.datas.findInstanceID], { relativeTo: this.route.parent })
        this.autoService.setTaskInfo(this.datas)
    }
}
