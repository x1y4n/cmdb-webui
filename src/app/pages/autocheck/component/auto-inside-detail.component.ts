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

    // 侧边宽度
    width: string = '0%'

    //任务下机器列表
    machineList: Array<any> = []

    //滑出分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1
    totalRow: number = 1
    totalNumber: number
    //选中要滑出的机器
    selRow: any = {}
    // 滑出数据
    detailData: Array<any> = []
    //滑出表头
    detailTh: Array<any> = [
        {
            name: '执行结果',
            param: 'result'
        },
        {
            name: '开始时间',
            param: 'begin_time'
        },
        {
            name: '结束时间',
            param: 'end_time'
        }
    ]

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
                for (let datas of data.data) {
                    datas.state == 1 ? datas.state = '下发成功' : datas.state = '下发失败'
                }
                this.machineList = data.data
            }
        })
    }


    // 跳到编辑任务界面
    editTask() {
        this.router.navigate(['auto-front-detail', this.datas.findInstanceID], { relativeTo: this.route.parent })
        this.autoService.setTaskInfo(this.datas)
        this.autoService.setTaskSelMach(this.machineList)
    }

    // 显示机器下选中脚本的历史记录 发请求得到记录详情 params:findInstanceID ciCode
    showShellDetail(row: any) {
        if (row != undefined && JSON.stringify(row) != '{}') {
            this.selRow = row
            let url = 'autoFindInstance/queryExecuteHistory.do?findInstanceID=' + row.findInstanceID + '&ciCode=' + row.ciCode + '&pageNum=' + this.selectPage
            this.cmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data.code == '000000') {
                    this.curPage = data.data.pageNum
                    this.totalPage = data.data.pageCount
                    this.selectPage = data.data.pageNum
                    this.totalRow = data.data.resultCount
                    this.totalNumber = data.data.resultCount
                    this.detailData = data.data.resultSet
                }
            })
            this.width = '42%';
        }
    }

    //划出分页
    pageChange(page: string) {
        this.selectPage = Number(page)
        this.showShellDetail(this.selRow)
    }
    // 手动收起历史记录小框
    toggle() {
        this.width = '0%';
    }
}
