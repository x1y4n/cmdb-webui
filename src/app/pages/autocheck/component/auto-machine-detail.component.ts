import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service'
import { AutoService } from '../auto-service.service'
import { Route } from '@angular/router/src/config';

@Component({
    selector: 'auto-mechine-detail',
    templateUrl: './../view/auto-machine-detail.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoMachineDetailComponent implements OnInit {

    // 传给子表头
    th: Array<any> = []

    // 选中脚本详情小框宽度
    width: string = '0%';

    //机器信息 上页带过来
    machineInfo: any = {}
    //机器下脚本信息
    machineShell: Array<any> = []
    //选中机器的cicode
    ciCode: string = ''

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
            name: '开始时间',
            param: 'begin_time'
        },
        {
            name: '结束时间',
            param: 'end_time'
        },
        {
            name: '执行结果',
            param: 'result'
        }
    ]


    constructor(private router: Router, private route: ActivatedRoute, private autoService: AutoService, private cmdbService: CmdbService) {

    }

    ngOnInit() {
        this.th = [{
            name: '发现名称',
            param: 'findName'
        }, {
            name: '发现类型',
            param: 'findType'
        }, {
            name: '创建时间',
            param: 'createTime'
        }, {
            name: '脚本名称',
            param: 'scriptName'
        }, {
            name: '脚本类型',
            param: 'scriptType'
        }, {
            name: '是否停止',
            param: 'stoped'
        }]
        this.ciCode = this.route.params['value']['id']
        this.machineInfo = this.autoService.getMachineInfo()
        this.getShellInMachine()
        // this.route.firstChild.params.subscribe(params => {
        //     this.id = params['id'] || params['params'].split('%%')[0];
        //     this.route.params.subscribe(params1 => {
        //         this.userid = params1['id'];
        //     })
        // })
        // this.minHeight = screen.height - 190 + 'px'
    }
    //查询机器下多少脚本
    getShellInMachine() {
        let url = 'autoFindInstance/queryAutoFindinfo.do?ciCode=' + this.ciCode
        this.cmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                for (let datas of this.machineShell) {
                  datas.stoped = datas.stoped ? '是' : '否'
                }
                this.machineShell = data.data
            }
        })

    }

    // 显示机器下选中脚本的历史记录 发请求得到记录详情 params:findInstanceID ciCode
    showShellDetail(row: any) {
        if (row != undefined && JSON.stringify(row) != '{}') {
            this.selRow = row
            let url = 'autoFindInstance/queryExecuteHistory.do?findInstanceID=' + row.findInstanceID + '&ciCode=' + this.ciCode + '&pageNum=' + this.selectPage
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
