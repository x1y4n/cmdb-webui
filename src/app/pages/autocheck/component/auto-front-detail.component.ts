import { OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges, Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service'
import { CodeMirrorComponent } from '../../../core/codeMirror/component/codeMirror.component'
import { sharedStylesheetJitUrl } from '@angular/compiler';
declare var $: any
@Component({
    selector: 'auto-front-detail',
    templateUrl: './../view/auto-front-detail.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoFrontDetailComponent implements OnInit {

    // 所选脚本id
    id: any;
    // 执行到那一步的ind
    stepInd: number = 0;


    // 查询 搜索机器列表
    keyword: string = '';
    // 查询 搜索脚本列表    
    shellKey: string = '';

    // 第一步
    //脚本分组
    groupInfo: string = '147'
    //全部脚本数据
    allShellData: Array<any> = []
    // 是否显示已选择机器div
    showMachine: boolean = false;
    //选中的脚本信息
    selectShell: any = {}
    //选中脚本的配置信息
    selectShellInfo: any = {}
    //脚本预览
    shellPreview: string = ''

    //AutoParamsInputComponent传来的脚本输入输出参数信息
    shellArgs: Array<any> = []
    shellOutputArgs: Array<any> = []


    //传给cron时间
    cronTime: string = '********'

    // 第二步
    //所有维护组 即机器分组
    machineGroup: Array<any> = []
    //选中机器分组
    machineGp: string = '0'
    //所有机器列表
    machineData: Array<any> = []
    //所选机器列表
    selectMachine: Array<any> = []
    //机器列表分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1
    totalRow: number = 1

    // 第三步

    // 给表传选择机器表头
    th: Array<any> = [
        {
            name: '机器名称',
            param: 'hostName'
        }, {
            name: 'IP',
            param: 'ip'
        }, {
            name: '所属系统',
            param: 'appSystem'
        }, {
            name: 'CI编号',
            param: 'ciCode'
        }
    ];
    // 给表传选择脚本 表头
    shellth: Array<any> = [
        {
            name: '脚本名称',
            param: 'name'
        }, {
            name: '脚本类型',
            param: 'type'
        }, {
            name: '执行账号',
            param: 'account'
        }, {
            name: '超时时长',
            param: 'timeout'
        }, {
            name: '描述',
            param: 'description'
        }
    ];

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private cmdbService: CmdbService
    ) {

    }

    ngOnInit() {
        this.id = this.route.params['value']['id']

        this.groupInfo = '147' // 脚本分组
        this.getShellData() // 脚本列表
        // 机器分组
        this.machineGp = '0'
        this.getMachineGroup()
        this.searchMachine('0') //机器列表
    }

    // 下一步 用数字统计执行到哪一步
    nextStep() {
        if (this.stepInd == 1) {

        }
        this.stepInd += 1
    }

    // 上一步
    preStep(ind?: number) {
        if (ind == 1) {
            //返回上一步时带出storage中时间
            this.cronTime = sessionStorage['cronTime']
        }
        this.stepInd -= 1
    }



    // 第一步执行规则开始
    //获取脚本全部信息
    getShellData() {
        let url = 'autoFindInstance/queryAutoScript.do?'
        let param = 'groupInfo=' + this.groupInfo
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.allShellData = data.data
            }
        })
    }

    //table传来的选中脚本信息
    selectShellChange(row: any) {
        this.selectShell = row
        console.log(row)
    }

    // 脚本预览
    preview(shell: any) {
        this.shellPreview = shell;
    }
    // 获取 搜索脚本列表
    searchShell() {
        console.log(this.shellKey)
    }

    //确认选择的脚本
    confirmShell() {
        $('#chooseShell').modal('hide')
        let url = 'autoFindInstance/queryAutoScriptByID.do?'
        let param = 'id=' + this.selectShell.id
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.selectShellInfo = data.data
            }
        })

    }
    // 第一步执行规则结束

    // 第二步选择机器开始
    // 第二步查询 搜索机器列表
    searchMachine(maintainGroupID?: string) {
        maintainGroupID == undefined ? this.machineGp = '0' : this.machineGp = maintainGroupID
        this.selectMachine = []
        console.log(maintainGroupID)
        console.log(this.keyword)
        let url = 'autoFindPCList/queryAutoFindPCList.do?'
        let param = 'moduleName=主机&keyword=' + this.keyword + '&maintainGroupID=' + this.machineGp
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code = '000000') {
                this.machineData = data.data.resultSet
                this.curPage = data.data.currPage
                this.totalPage = data.data.pageCount
                this.selectPage = data.data.currPage
                this.totalRow = data.data.rowCount
            }
        })
    }
    //获取所有机器分组 即维护组
    getMachineGroup() {
        this.machineGroup = [{
            maintainGroupID: '0',
            groupName: '全部分组'
        }, {
            maintainGroupID: '-1',
            groupName: '未分组机器'
        }]
        let url = 'maintainGroup/getMaintainGroupList.do?pageSize=999999'
        this.cmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                for (let group of data.data['resultSet']) {
                    this.machineGroup.push({
                        maintainGroupID: group.maintainGroupID,
                        groupName: group.groupName
                    })
                }
            }
        })
    }
    //机器列表页分页
    pageChange(selectPage: any) {
        this.searchMachine();

    }

    //table传来的选中机器信息
    selectMachineChange(row: any) {
        this.selectMachine = row
        console.log(row)
    }
    // 查看已选机器
    viewMachine() {
        this.showMachine = true;
    }
    // 第二步结束
}
