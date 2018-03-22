import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Route } from '@angular/router/src/config';
import { CmdbService } from '../../../core/service/cmdb-service.service'
import { AutoService } from '../auto-service.service'


@Component({
    selector: 'auto-history',
    templateUrl: './../view/auto-historypage.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoHistoryPageComponent implements OnInit {

    //查找机器信息关键字
    keyword: string = ''

    //滑出分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1
    totalRow: number = 1
    totalNumber: number

    //机器列表
    machineList: Array<any> = []

    constructor(private route: ActivatedRoute, private router: Router, private cmdbService: CmdbService, private autoService: AutoService) {

    }

    ngOnInit() {
        this.searchMachine()
    }

    //查找机器列表 
    searchMachine() {
        let url = 'autoFindPCList/queryAutoFindPCList.do?'
        let param = 'moduleName=主机&&pageSize=10&pageNum=' + this.selectPage + '&keyword=' + this.keyword
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code = '000000') {
                this.curPage = data.data.currPage
                this.totalPage = data.data.pageCount
                this.selectPage = data.data.currPage
                this.totalRow = data.data.rowCount
                this.totalNumber = data.data.rowCount
                this.machineList = data.data.resultSet
            }
        })
    }

    //清空搜索栏
    empty(event: any) {
        if (event.keyCode == '8' && this.keyword == '') {
            this.searchMachine()
        }
    }

    //分页
    pageChange(page: string) {
        this.selectPage = Number(page)
        this.searchMachine()
    }

    //点击行显示机器下脚本详情
    showDetail(data: any) {
        this.router.navigate(['auto-machine-detail', data.ciCode], { relativeTo: this.route.parent })
        this.autoService.setMachineInfo(data)
    }

}
